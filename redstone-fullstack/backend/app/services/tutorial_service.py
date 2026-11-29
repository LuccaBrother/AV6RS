from sqlalchemy import or_

from ..extensions import db
from ..models import Nivel, Tutorial
from .erros import ServicoErro


def listar_niveis():
    return [n.to_dict() for n in Nivel.query.order_by(Nivel.ordem)]


def listar_por_nivel(slug):
    nivel = Nivel.query.filter_by(slug=slug).first()
    if not nivel:
        raise ServicoErro("Nível não encontrado", 404)
    return {"nivel": nivel.to_dict(), "tutoriais": [t.to_dict() for t in nivel.tutoriais]}


def obter(tutorial_id):
    t = db.session.get(Tutorial, tutorial_id)
    if not t:
        raise ServicoErro("Tutorial não encontrado", 404)
    return t


def buscar(termo, dificuldade=None):
    q = Tutorial.query
    if termo:
        like = f"%{termo}%"
        q = q.filter(or_(Tutorial.titulo.ilike(like), Tutorial.descricao.ilike(like)))
    if dificuldade:
        q = q.filter(Tutorial.dificuldade == dificuldade)
    return [t.to_dict() for t in q.order_by(Tutorial.nivel_id, Tutorial.ordem)]
