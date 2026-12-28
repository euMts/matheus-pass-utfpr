# Matheus Pass | Engenheiro de Software

Site pessoal desenvolvido para apresentar meu perfil profissional, experiência e tecnologias que trabalho.

**URL:** [matheuspass.dev](https://www.matheuspass.dev/)

## Sobre

Site pessoal moderno e responsivo desenvolvido com HTML e TailwindCSS. O site apresenta informações sobre minha trajetória profissional como Engenheiro de Software, experiência em diferentes empresas e stack de tecnologias.

## Funcionalidades

- **Perfil pessoal**: Apresentação com informações básicas, idade dinâmica e horário local (GMT-3)
- **Links sociais**: Acesso rápido para Instagram, YouTube, LinkedIn e GitHub
- **Carrossel de tecnologias**: Exibição animada das tecnologias que trabalho com scroll infinito
- **Seção de experiência**: Histórico profissional interativo com tabs para cada empresa
- **Seção open source**: Destaque para os projetos Vizao e AI Usage Visualizer
- **Design responsivo**: Interface adaptável para diferentes tamanhos de tela
- **Animações suaves**: Transições e efeitos visuais para melhor UX
- **SEO otimizado**: Open Graph, Twitter Cards, dados estruturados (JSON-LD) e hreflang configurados
- **Internacionalização (i18n)**: Suporte a Português (PT-BR) e Inglês (EN-US) com seletor de idioma
  - Tradução de todo o conteúdo do site
  - Persistência da preferência de idioma no localStorage
  - URL própria para cada idioma: `/` (português) e `/en/` (inglês)
- **llms.txt**: Arquivo na raiz do repositório com resumo do perfil e orientações para modelos de linguagem e ferramentas que indexam o site (ver seção abaixo)

## llms.txt

O projeto inclui o arquivo [`llms.txt`](./llms.txt) na raiz, no espírito do padrão [llms.txt](https://llmstxt.org/) para sites: texto em Markdown com visão geral do portfólio, links relevantes, experiência, formação e **orientações para LLMs** (priorizar a página inicial, usar GitHub/LinkedIn como extensão da presença pública, não inventar dados).

Útil para assistentes, crawlers e documentação automática que precisam de contexto fiel sobre o site e o autor.

## Stack de Tecnologias

### Site
- **HTML5**: Estrutura semântica
- **CSS3**: Estilização customizada
- **TailwindCSS v4**: Framework CSS utilitário via CDN
- **JavaScript**: Funcionalidades interativas

### Tecnologias que trabalho
Tailwind, TypeScript, React, Python, Node.js, Next.js, Styled Components, MongoDB, PostgreSQL, C#, Git, Linux, Supabase

## Estrutura do Projeto

```
matheus-pass-utfpr/
├── img/                    # Ícones SVG
│   ├── email.svg
│   ├── github.svg
│   ├── instagram.svg
│   ├── linkedin.svg
│   ├── pattern.svg
│   └── youtube.svg
├── links/                  # Páginas adicionais
│   └── index.html
├── en/                     # Página em inglês (gerada, não editar)
│   └── index.html
├── scripts/
│   └── build-en.js         # Gera en/index.html
├── CNAME                   # Domínio customizado
├── index.html              # Página principal
├── main.js                 # JavaScript (traduções, interações, horário)
├── llms.txt                # Resumo e orientações para LLMs / ferramentas
├── robots.txt              # Configuração de crawlers
├── sitemap.xml             # Mapa do site
├── styles.css              # Estilos customizados
└── README.md               # Documentação
```

## Experiência Profissional

- **R-Torn Inteligência Tributária** (Dez 2026 - Atual) - Analista de TI Pleno
- **Maxicon Sistemas** (Jun 2026 - Nov 2026) - Desenvolvedor de Software
- **Verzel** (Abr 2025 - Abr 2026) - Desenvolvedor Full Stack
- **Cyms Apps** (Abr 2024 - Set 2024) - Desenvolvedor de Software
- **Marinho Corp** (Out 2021 - Set 2022) - Engenheiro de Software
- **Line Telecom** (Abr 2021 - Ago 2021) - Suporte Técnico

## Características do Design

- **Tema escuro**: Interface com fundo #09090b
- **Gradientes**: Efeitos de gradiente em elementos visuais
- **Tipografia**: Fontes Inter e Poppins do Google Fonts
- **Animações**: Hover effects, transições suaves e carrossel infinito
- **Layout flexível**: Design responsivo com Flexbox

## Como Usar

1. Clone o repositório:
```bash
git clone https://github.com/eumts/matheus-pass-utfpr.git
```

2. Abra o arquivo `index.html` em seu navegador ou use um servidor local:
```bash
# Usando Python
python -m http.server 8000

# Usando Node.js
npx http-server
```

3. Acesse `http://localhost:8000` no navegador

### Versão em inglês

`en/index.html` é gerado a partir de `index.html` e das traduções em `main.js`. Depois de alterar um desses arquivos, execute:

```bash
node scripts/build-en.js
```

## Responsividade

O site é totalmente responsivo e otimizado para:
- Desktop (1920px+)
- Laptop (1024px - 1919px)
- Tablet (768px - 1023px)
- Mobile (320px - 767px)

## Contato

**Matheus Pass**
- LinkedIn: [@matheusetp](https://www.linkedin.com/in/matheusetp/)
- GitHub: [@eumts](https://github.com/eumts/)
- Instagram: [@devmts_](https://www.instagram.com/devmts_/)
- YouTube: [@devmts](https://www.youtube.com/@devmts)

---

Criado por Matheus Tem Pass usando HTML e TailwindCSS.
