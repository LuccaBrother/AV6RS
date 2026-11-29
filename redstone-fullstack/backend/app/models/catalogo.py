"""Classes de catálogo: conteúdo educativo sobre Redstone."""
from ..extensions import db


class Nivel(db.Model):
    """Aba do site: Básico, Intermediário, Avançado ou Entretenimento."""
    __tablename__ = "niveis"
    id = db.Column(db.Integer, primary_key=True)
    slug = db.Column(db.String(40), unique=True, nullable=False)
    nome = db.Column(db.String(60), nullable=False)
    ordem = db.Column(db.Integer, default=0)
    introducao = db.Column(db.String(300))
    tutoriais = db.relationship("Tutorial", back_populates="nivel", order_by="Tutorial.ordem")

    def to_dict(self):
        return {"id": self.id, "slug": self.slug, "nome": self.nome, "ordem": self.ordem, "introducao": self.introducao}


class Edicao(db.Model):
    """Edição do Minecraft: Java, Bedrock ou ambas."""
    __tablename__ = "edicoes"
    id = db.Column(db.Integer, primary_key=True)
    nome = db.Column(db.String(30), unique=True, nullable=False)


class Material(db.Model):
    """Item do jogo usado nas construções (ex.: Funil, Pistão grudento)."""
    __tablename__ = "materiais"
    id = db.Column(db.Integer, primary_key=True)
    nome = db.Column(db.String(120), unique=True, nullable=False)


class Termo(db.Model):
    """Verbete do vocabulário (Farm, Drop, Chunk...)."""
    __tablename__ = "termos"
    id = db.Column(db.Integer, primary_key=True)
    termo = db.Column(db.String(60), nullable=False)
    definicao = db.Column(db.Text, nullable=False)

    def to_dict(self):
        return {"id": self.id, "termo": self.termo, "definicao": self.definicao}


class Componente(db.Model):
    """Bloco/componente de Redstone e sua analogia digital."""
    __tablename__ = "componentes"
    id = db.Column(db.Integer, primary_key=True)
    nome = db.Column(db.String(80), nullable=False)
    funcao = db.Column(db.Text, nullable=False)
    analogia = db.Column(db.String(120))

    def to_dict(self):
        return {"id": self.id, "nome": self.nome, "funcao": self.funcao, "analogia": self.analogia}


class PortaLogica(db.Model):
    """Porta lógica (NOT, OR, AND, XOR) aplicada à Redstone."""
    __tablename__ = "portas_logicas"
    id = db.Column(db.Integer, primary_key=True)
    nome = db.Column(db.String(40), nullable=False)
    descricao = db.Column(db.Text, nullable=False)
    formula = db.Column(db.String(60))

    def to_dict(self):
        return {"id": self.id, "nome": self.nome, "descricao": self.descricao, "formula": self.formula}
