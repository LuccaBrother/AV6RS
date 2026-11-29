"""Cria as tabelas e popula o banco. Uso: python seed.py [--reset]"""
import json
import re
import sys
from pathlib import Path

from app import create_app
from app.extensions import db
from app.models import (Componente, Edicao, Material, Nivel, Passo, PortaLogica,
                        Termo, Tutorial, TutorialMaterial)

DIR = Path(__file__).parent / "seed"


def carregar(nome):
    return json.loads((DIR / nome).read_text(encoding="utf-8"))


def separar_edicao(texto):
    """'Java e Bedrock (obs)' -> ('Java e Bedrock', 'obs')."""
    m = re.search(r"\((.*)\)", texto)
    nota = m.group(1) if m else None
    if texto.startswith("Depende"):
        return "Java e Bedrock", "Depende do projeto"
    if texto.startswith("Java e Bedrock"):
        return "Java e Bedrock", nota
    return ("Java" if texto.startswith("Java") else "Bedrock"), nota


def obter_ou_criar(modelo, **filtro):
    obj = modelo.query.filter_by(**filtro).first()
    if not obj:
        obj = modelo(**filtro)
        db.session.add(obj)
        db.session.flush()
    return obj


def popular():
    dados, conteudo = carregar("tutoriais.json"), carregar("conteudo.json")
    niveis = {}
    for n in dados["niveis"]:
        niveis[n["slug"]] = Nivel(**n)
        db.session.add(niveis[n["slug"]])
    for t in dados["tutoriais"]:
        nome_ed, nota = separar_edicao(t["edicao"])
        tut = Tutorial(titulo=t["titulo"], dificuldade=t["dificuldade"], descricao=t["descricao"],
                       como_funciona=t["como_funciona"], mapa=t["mapa"], ordem=t["ordem"],
                       nota_edicao=nota, nivel=niveis[t["nivel"]],
                       edicao=obter_ou_criar(Edicao, nome=nome_ed))
        for nome, qtd in t["materiais"]:
            tut.materiais.append(TutorialMaterial(material=obter_ou_criar(Material, nome=nome), quantidade=qtd))
        for i, texto in enumerate(t["passos"], 1):
            tut.passos.append(Passo(ordem=i, texto=texto))
        db.session.add(tut)
    db.session.add_all([Termo(**x) for x in conteudo["termos"]])
    db.session.add_all([Componente(**x) for x in conteudo["componentes"]])
    db.session.add_all([PortaLogica(**x) for x in conteudo["portas"]])
    db.session.commit()


if __name__ == "__main__":
    app = create_app()
    with app.app_context():
        if "--reset" in sys.argv:
            db.drop_all()
        db.create_all()
        if Nivel.query.first():
            print("Banco já populado. Use --reset para recriar.")
        else:
            popular()
            print("Banco populado com sucesso.")
