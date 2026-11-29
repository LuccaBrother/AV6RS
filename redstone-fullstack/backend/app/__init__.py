"""Fábrica da aplicação. Camadas: models (dados) -> services (regras) -> routes (HTTP)."""
from flask import Flask, jsonify
from flask_cors import CORS

from .config import Config
from .extensions import db
from .routes import registrar_rotas
from .services.erros import ServicoErro


def create_app():
    app = Flask(__name__)
    app.config.from_object(Config)
    app.json.ensure_ascii = False
    CORS(app, origins=app.config["CORS_ORIGINS"])
    db.init_app(app)
    registrar_rotas(app)

    @app.errorhandler(ServicoErro)
    def erro_servico(e):
        return jsonify({"erro": e.mensagem}), e.status

    return app
