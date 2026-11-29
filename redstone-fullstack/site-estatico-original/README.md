# Tutoriais de Redstone no Minecraft

Site estático em HTML, CSS e JavaScript puros (sem frameworks).

## Estrutura
```text
tutoriais-redstone/
├── index.html  basico.html  intermediario.html  avancado.html  entretenimento.html
├── css/style.css
├── js/script.js      (dados dos tutoriais, cabeçalho comum, interações)
└── assets/ (images, icons)
```

## Como executar
- **Direto no navegador:** abra `index.html` com duplo clique.
- **Live Server (VS Code):** instale a extensão *Live Server*, clique com o botão direito em `index.html` e escolha **Open with Live Server**.
- **Alternativa:** `python3 -m http.server 8000` na pasta e acesse `http://localhost:8000`.

## Bibliotecas e recursos externos
| Recurso | Uso | Como é carregado |
|---|---|---|
| Google Fonts: **Press Start 2P** | Títulos com estética de pixel | `<link>` no HTML (precisa de internet) |
| Google Fonts: **Nunito** | Texto de leitura | `<link>` no HTML (precisa de internet) |

Nenhuma biblioteca JavaScript foi usada. Sem internet, o site usa as fontes de reserva do sistema.

## Observações
- Os diagramas são esquemas gerados em SVG pelo `script.js` (letras = blocos; legenda em cada card).
- Para adicionar um tutorial, inclua um objeto em `T.<página>` no `script.js`.
- Cada tutorial indica a edição (Java/Bedrock). Teste no seu mundo, pois versões podem alterar mecânicas.
