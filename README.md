# Portfólio — Albert Henrique

Portfólio pessoal minimalista e responsivo desenvolvido exclusivamente com **HTML5 semântico**, **CSS3 modular** e **JavaScript puro (ES Modules)**, sem frameworks ou bibliotecas externas.

## Estrutura do Projeto

```text
portfolio/
├── index.html                 # Estrutura semântica one-page e importação dos módulos
├── assets/
│   ├── images/                # Prévias dos projetos (pronto para prints reais .png/.webp)
│   └── docs/                  # Pasta destinada ao arquivo curriculo.pdf
├── src/
│   ├── styles/
│   │   ├── reset.css          # Reset básico e acessibilidade (scroll e prefers-reduced-motion)
│   │   ├── variables.css      # Tokens de tema claro/escuro, tipografia e escala de 4px
│   │   ├── layout.css         # Containers, cabeçalho fixo, grids e breakpoints responsivos
│   │   └── components.css     # Navegação, botões, cards, tags e bloco de contato
│   ├── data/
│   │   └── projects.js        # Lista exportada com os dados dos projetos
│   └── js/
│       ├── main.js            # Ponto de entrada: inicializa tema, projetos, menu mobile e cópia
│       ├── theme.js           # Alternância claro/escuro com prefers-color-scheme e localStorage
│       └── renderProjects.js  # Renderização segura dos cards de projetos no DOM
└── README.md
```
