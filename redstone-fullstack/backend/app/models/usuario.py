from datetime import datetime, timezone

from werkzeug.security import check_password_hash, generate_password_hash

from ..extensions import db


def agora():
    return datetime.now(timezone.utc)


class Usuario(db.Model):
    __tablename__ = "usuarios"
    id = db.Column(db.Integer, primary_key=True)
    nome = db.Column(db.String(80), nullable=False)
    email = db.Column(db.String(120), unique=True, nullable=False)
    senha_hash = db.Column(db.String(255), nullable=False)
    criado_em = db.Column(db.DateTime, default=agora)

    def definir_senha(self, senha):
        self.senha_hash = generate_password_hash(senha)

    def confere_senha(self, senha):
        return check_password_hash(self.senha_hash, senha)

    def to_dict(self):
        return {"id": self.id, "nome": self.nome, "email": self.email}


class Comentario(db.Model):
    __tablename__ = "comentarios"
    id = db.Column(db.Integer, primary_key=True)
    texto = db.Column(db.Text, nullable=False)
    criado_em = db.Column(db.DateTime, default=agora)
    usuario_id = db.Column(db.Integer, db.ForeignKey("usuarios.id"), nullable=False)
    tutorial_id = db.Column(db.Integer, db.ForeignKey("tutoriais.id"), nullable=False)
    usuario = db.relationship("Usuario", lazy="joined")

    def to_dict(self):
        return {"id": self.id, "texto": self.texto, "autor": self.usuario.nome,
                "usuario_id": self.usuario_id, "criado_em": self.criado_em.isoformat()}


class Favorito(db.Model):
    __tablename__ = "favoritos"
    usuario_id = db.Column(db.Integer, db.ForeignKey("usuarios.id"), primary_key=True)
    tutorial_id = db.Column(db.Integer, db.ForeignKey("tutoriais.id"), primary_key=True)
