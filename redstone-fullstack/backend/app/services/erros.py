class ServicoErro(Exception):
    """Erro de regra de negócio; as rotas o convertem em resposta HTTP."""

    def __init__(self, mensagem, status=400):
        super().__init__(mensagem)
        self.mensagem = mensagem
        self.status = status
