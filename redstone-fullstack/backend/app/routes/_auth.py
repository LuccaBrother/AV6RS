from functools import wraps

from flask import g, request

from ..services import usuario_service
from ..services.erros import ServicoErro


def auth_required(fn):
    @wraps(fn)
    def wrapper(*args, **kwargs):
        cab = request.headers.get("Authorization", "")
        if not cab.startswith("Bearer "):
            raise ServicoErro("Autenticação necessária", 401)
        g.usuario = usuario_service.verificar_token(cab[7:])
        return fn(*args, **kwargs)
    return wrapper
