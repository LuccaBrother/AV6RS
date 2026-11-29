from flask import Blueprint, jsonify, request

from ..services import tutorial_service

bp = Blueprint("tutoriais", __name__)


@bp.get("/niveis")
def niveis():
    return jsonify(tutorial_service.listar_niveis())


@bp.get("/niveis/<slug>/tutoriais")
def por_nivel(slug):
    return jsonify(tutorial_service.listar_por_nivel(slug))


@bp.get("/tutoriais")
def busca():
    return jsonify(tutorial_service.buscar(request.args.get("q"), request.args.get("dificuldade")))


@bp.get("/tutoriais/<int:tutorial_id>")
def detalhe(tutorial_id):
    return jsonify(tutorial_service.obter(tutorial_id).to_dict())
