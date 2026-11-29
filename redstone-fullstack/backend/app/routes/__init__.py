from flask import jsonify

from . import conteudo, tutoriais, usuarios


def registrar_rotas(app):
    for modulo in (tutoriais, conteudo, usuarios):
        app.register_blueprint(modulo.bp, url_prefix="/api")

    @app.get("/api/saude")
    def saude():
        return jsonify({"status": "ok"})
