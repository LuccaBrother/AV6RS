# Tutoriais de Redstone no Minecraft — versão full-stack

O site estático original (HTML/CSS/JS) foi transformado em uma aplicação com API e banco de dados,
mantendo a mesma identidade visual (amarelo `#fff2a9`, vermelho `#aa0f01`, fonte Press Start 2P + Nunito).
O site antigo continua em `site-estatico-original/` para consulta.

## Arquitetura

```text
redstone-fullstack/
├── docker-compose.yml          # PostgreSQL
├── backend/                    # Python + Flask + SQLAlchemy
│   ├── run.py  seed.py  requirements.txt  .env.example
│   ├── seed/                   # dados iniciais (JSON extraídos do site original)
│   └── app/
│       ├── models/             # CAMADA 1 – modelos (tabelas)
│       ├── services/           # CAMADA 2 – regras de negócio
│       └── routes/             # CAMADA 3 – rotas HTTP (blueprints)
└── frontend/                   # Next.js (React) + Tailwind
    ├── app/                    # páginas: /, /[nivel], /entrar
    ├── components/  lib/
    └── tailwind.config.js
```

Fluxo: rota recebe a requisição → chama o serviço (valida e aplica regras) → o serviço usa os odelos (SQLAlchemy) para falar com o banco.

## Classes do sistema (12 modelos)

| Classe | Papel |
|---|---|
| `Nivel` | Abas Básico, Intermediário, Avançado, Entretenimento |
| `Tutorial` | Tutorial com dificuldade, descrição, diagrama e "como funciona" |
| `Passo` | Passos ordenados de um tutorial |
| `Material` | Catálogo de itens do jogo |
| `TutorialMaterial` | Associação tutorial × material com a quantidade |
| `Edicao` | Java, Bedrock ou Java e Bedrock |
| `Termo` | Vocabulário (Farm, Drop, Chunk…) |
| `Componente` | Componentes de Redstone e analogia digital |
| `PortaLogica` | NOT, OR, AND, XOR |
| `Usuario` | Conta (senha com hash) |
| `Comentario` | Comentário de um usuário em um tutorial |
| `Favorito` | Tutorial favoritado por um usuário |

## Como executar

**1. Banco (PostgreSQL via Docker)**
```bash
docker compose up -d db
```
(Para MySQL, crie o banco e use `DATABASE_URL=mysql+pymysql://usuario:senha@localhost:3306/redstone`. Sem `DATABASE_URL`, o backend usa SQLite.)

**2. Backend**

cd backend
python -m venv .venv
source .venv/bin/activate        # Windows: .venv\Scripts\activate
pip install -r requirements.txt
cp .env.example .env             # Windows: copy .env.example .env
python seed.py                   # cria as tabelas e popula o banco
python run.py

**3. Frontend**
```bash
cd frontend
npm install
cp .env.local.example .env.local
npm run dev                                         # http://localhost:3000
```
O Live Server não é mais necessário: o Next.js serve as páginas.

## API (prefixo `/api`)

| Método | Rota | Descrição |
|---|---|---|
| GET | `/niveis`, `/niveis/<slug>/tutoriais` | Níveis e seus tutoriais |
| GET | `/tutoriais?q=&dificuldade=` · `/tutoriais/<id>` | Busca e detalhe |
| GET | `/termos`, `/componentes`, `/portas-logicas` | Conteúdo da Introdução |
| POST | `/auth/registro`, `/auth/login` · GET `/auth/eu` | Autenticação (token Bearer, 7 dias) |
| GET/POST | `/tutoriais/<id>/comentarios` | Listar / comentar (POST exige login) |
| DELETE | `/comentarios/<id>` | Remover o próprio comentário |
| POST | `/tutoriais/<id>/favorito` · GET `/favoritos` | Alternar / listar favoritos |

## Bibliotecas

**Backend:** Flask, Flask-SQLAlchemy, SQLAlchemy, Flask-Cors, psycopg2-binary (PostgreSQL), PyMySQL (MySQL), python-dotenv, gunicorn.
**Frontend:** Next.js, React, React DOM, Tailwind CSS, PostCSS, Autoprefixer; fontes Press Start 2P e Nunito via `next/font/google`.

## Observações
- Defina `SECRET_KEY` real em produção.
- Para adicionar um tutorial, inclua-o em `backend/seed/tutoriais.json` e rode `python seed.py --reset` (ou crie via SQLAlchemy).
