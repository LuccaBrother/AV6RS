from flask import Blueprint, g, jsonify, request

from ..services import usuario_service as svc
from ._auth import auth_required

bp = Blueprint("usuarios", __name__)


def corpo():
    return request.get_json(silent=True) or {}


@bp.post("/auth/registro")
def registro():
    d = corpo()
    return jsonify(svc.registrar(d.get("nome"), d.get("email"), d.get("senha"))), 201


@bp.post("/auth/login")
def login():
    d = corpo()
    return jsonify(svc.autenticar(d.get("email"), d.get("senha")))


@bp.get("/auth/eu")
@auth_required
def eu():
    return jsonify(g.usuario.to_dict())


@bp.get("/tutoriais/<int:tutorial_id>/comentarios")
def comentarios(tutorial_id):
    return jsonify(svc.listar_comentarios(tutorial_id))


@bp.post("/tutoriais/<int:tutorial_id>/comentarios")
@auth_required
def comentar(tutorial_id):
    return jsonify(svc.comentar(g.usuario, tutorial_id, corpo().get("texto"))), 201


@bp.delete("/comentarios/<int:comentario_id>")
@auth_required
def remover(comentario_id):
    svc.remover_comentario(g.usuario, comentario_id)
    return "", 204


@bp.post("/tutoriais/<int:tutorial_id>/favorito")
@auth_required
def favoritar(tutorial_id):
    return jsonify(svc.alternar_favorito(g.usuario, tutorial_id))


@bp.get("/favoritos")
@auth_required
def favoritos():
    return jsonify(svc.listar_favoritos(g.usuario))
