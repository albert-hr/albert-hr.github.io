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

## Como Rodar Localmente

Como o projeto utiliza `<script type="module">`, os navegadores bloqueiam importações de ES Modules quando o arquivo `index.html` é aberto diretamente pelo protocolo `file://` (política de CORS). Para rodar corretamente, sirva a pasta por um servidor HTTP local:

### Opção 1 — Node.js
```bash
npx serve .
```

### Opção 2 — Python
```bash
python -m http.server 8000
```
Depois, acesse `http://localhost:8000` no navegador.

### Opção 3 — VS Code
Instale a extensão **Live Server**, clique com o botão direito em `index.html` e selecione **Open with Live Server**.

## Personalização Rápida

- **Currículo:** adicione seu arquivo em `assets/docs/curriculo.pdf`.
- **Imagens dos projetos:** substitua os arquivos em `assets/images/` por capturas reais e atualize o campo `image` em `src/data/projects.js`.
- **Links e e-mail:** atualize os atributos `href="#"` de GitHub/LinkedIn e o e-mail em `index.html` (botão `Copiar e-mail` e texto exibido) e em `src/data/projects.js`.
