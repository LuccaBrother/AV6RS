from ..models import Componente, PortaLogica, Termo


def listar_termos():
    return [t.to_dict() for t in Termo.query.order_by(Termo.id)]


def listar_componentes():
    return [c.to_dict() for c in Componente.query.order_by(Componente.id)]


def listar_portas():
    return [p.to_dict() for p in PortaLogica.query.order_by(PortaLogica.id)]
