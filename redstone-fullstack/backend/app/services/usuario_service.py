import re

from flask import current_app
from itsdangerous import BadSignature, SignatureExpired, URLSafeTimedSerializer

from ..extensions import db
from ..models import Comentario, Favorito, Usuario
from . import tutorial_service
from .erros import ServicoErro

VALIDADE_TOKEN = 60 * 60 * 24 * 7  # 7 dias


def _serializer():
    return URLSafeTimedSerializer(current_app.config["SECRET_KEY"])


def gerar_token(usuario):
    return _serializer().dumps({"id": usuario.id})


def verificar_token(token):
    try:
        dados = _serializer().loads(token, max_age=VALIDADE_TOKEN)
    except (BadSignature, SignatureExpired):
        raise ServicoErro("Sessão inválida ou expirada", 401)
    usuario = db.session.get(Usuario, dados["id"])
    if not usuario:
        raise ServicoErro("Usuário não encontrado", 401)
    return usuario


def registrar(nome, email, senha):
    nome, email = (nome or "").strip(), (email or "").strip().lower()
    if not nome or not re.match(r"^[^@\s]+@[^@\s]+\.[^@\s]+$", email):
        raise ServicoErro("Informe nome e e-mail válidos")
    if len(senha or "") < 6:
        raise ServicoErro("A senha precisa ter ao menos 6 caracteres")
    if Usuario.query.filter_by(email=email).first():
        raise ServicoErro("E-mail já cadastrado", 409)
    u = Usuario(nome=nome, email=email)
    u.definir_senha(senha)
    db.session.add(u)
    db.session.commit()
    return {"token": gerar_token(u), "usuario": u.to_dict()}


def autenticar(email, senha):
    u = Usuario.query.filter_by(email=(email or "").strip().lower()).first()
    if not u or not u.confere_senha(senha or ""):
        raise ServicoErro("E-mail ou senha incorretos", 401)
    return {"token": gerar_token(u), "usuario": u.to_dict()}


def listar_comentarios(tutorial_id):
    tutorial_service.obter(tutorial_id)
    cs = Comentario.query.filter_by(tutorial_id=tutorial_id).order_by(Comentario.criado_em.desc())
    return [c.to_dict() for c in cs]


def comentar(usuario, tutorial_id, texto):
    tutorial_service.obter(tutorial_id)
    texto = (texto or "").strip()
    if not texto or len(texto) > 1000:
        raise ServicoErro("O comentário deve ter entre 1 e 1000 caracteres")
    c = Comentario(texto=texto, usuario_id=usuario.id, tutorial_id=tutorial_id)
    db.session.add(c)
    db.session.commit()
    return c.to_dict()


def remover_comentario(usuario, comentario_id):
    c = db.session.get(Comentario, comentario_id)
    if not c:
        raise ServicoErro("Comentário não encontrado", 404)
    if c.usuario_id != usuario.id:
        raise ServicoErro("Você só pode remover seus comentários", 403)
    db.session.delete(c)
    db.session.commit()


def alternar_favorito(usuario, tutorial_id):
    tutorial_service.obter(tutorial_id)
    fav = db.session.get(Favorito, (usuario.id, tutorial_id))
    if fav:
        db.session.delete(fav)
    else:
        db.session.add(Favorito(usuario_id=usuario.id, tutorial_id=tutorial_id))
    db.session.commit()
    return {"favorito": fav is None}


def listar_favoritos(usuario):
    return [f.tutorial_id for f in Favorito.query.filter_by(usuario_id=usuario.id)]
