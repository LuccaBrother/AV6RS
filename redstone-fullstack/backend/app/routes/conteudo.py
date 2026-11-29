from flask import Blueprint, jsonify

from ..services import conteudo_service

bp = Blueprint("conteudo", __name__)


@bp.get("/termos")
def termos():
    return jsonify(conteudo_service.listar_termos())


@bp.get("/componentes")
def componentes():
    return jsonify(conteudo_service.listar_componentes())


@bp.get("/portas-logicas")
def portas():
    return jsonify(conteudo_service.listar_portas())
