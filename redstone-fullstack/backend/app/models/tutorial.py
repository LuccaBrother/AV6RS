from ..extensions import db


class Tutorial(db.Model):
    __tablename__ = "tutoriais"
    id = db.Column(db.Integer, primary_key=True)
    titulo = db.Column(db.String(150), nullable=False)
    dificuldade = db.Column(db.String(10), nullable=False)  # Fácil | Médio | Difícil
    descricao = db.Column(db.Text, nullable=False)
    como_funciona = db.Column(db.Text, nullable=False)
    mapa = db.Column(db.JSON, nullable=False)  # diagrama: lista de linhas com letras
    nota_edicao = db.Column(db.String(200))
    ordem = db.Column(db.Integer, default=0)
    nivel_id = db.Column(db.Integer, db.ForeignKey("niveis.id"), nullable=False)
    edicao_id = db.Column(db.Integer, db.ForeignKey("edicoes.id"), nullable=False)

    nivel = db.relationship("Nivel", back_populates="tutoriais")
    edicao = db.relationship("Edicao")
    materiais = db.relationship("TutorialMaterial", cascade="all, delete-orphan", lazy="selectin")
    passos = db.relationship("Passo", cascade="all, delete-orphan", order_by="Passo.ordem", lazy="selectin")

    def to_dict(self):
        return {
            "id": self.id, "titulo": self.titulo, "dificuldade": self.dificuldade,
            "descricao": self.descricao, "como_funciona": self.como_funciona, "mapa": self.mapa,
            "edicao": self.edicao.nome, "nota_edicao": self.nota_edicao, "nivel": self.nivel.slug,
            "materiais": [{"nome": m.material.nome, "quantidade": m.quantidade} for m in self.materiais],
            "passos": [p.texto for p in self.passos],
        }


class TutorialMaterial(db.Model):
    """Associação Tutorial x Material com a quantidade aproximada."""
    __tablename__ = "tutorial_materiais"
    id = db.Column(db.Integer, primary_key=True)
    tutorial_id = db.Column(db.Integer, db.ForeignKey("tutoriais.id"), nullable=False)
    material_id = db.Column(db.Integer, db.ForeignKey("materiais.id"), nullable=False)
    quantidade = db.Column(db.String(60), nullable=False)
    material = db.relationship("Material", lazy="joined")


class Passo(db.Model):
    __tablename__ = "passos"
    id = db.Column(db.Integer, primary_key=True)
    tutorial_id = db.Column(db.Integer, db.ForeignKey("tutoriais.id"), nullable=False)
    ordem = db.Column(db.Integer, nullable=False)
    texto = db.Column(db.Text, nullable=False)
