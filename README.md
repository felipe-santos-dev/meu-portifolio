# Portfólio — Felipe Santos

Portfólio profissional de página única para candidaturas a **estágio e vagas júnior em desenvolvimento de software**, com foco em back-end e integração entre software e automação industrial.

A página foi construída para ser lida em poucos segundos por quem recruta: quem é o candidato, o que procura, quais tecnologias usa, quais projetos consegue mostrar e como entrar em contato.

---

## Sumário

- [Tecnologias](#tecnologias)
- [Instalação](#instalação)
- [Execução local](#execução-local)
- [Como alterar os dados](#como-alterar-os-dados)
- [Como adicionar um projeto](#como-adicionar-um-projeto)
- [Como substituir o currículo](#como-substituir-o-currículo)
- [Formulário de contato](#formulário-de-contato)
- [Integração com o GitHub](#integração-com-o-github)
- [Deploy](#deploy)
- [Estrutura de pastas](#estrutura-de-pastas)
- [Acessibilidade e desempenho](#acessibilidade-e-desempenho)

---

## Tecnologias

| Camada | Escolha | Por quê |
| --- | --- | --- |
| Build | **Vite** | Build rápido, saída estática leve, publicação gratuita em qualquer host. |
| Interface | **React 18 + TypeScript** | Componentes reutilizáveis e tipagem dos dados de projetos, experiências e competências. |
| Estilo | **Tailwind CSS** | Sistema de espaçamento e cores consistente, com tokens próprios em `src/index.css`. |
| Rotas | **react-router-dom** | Necessário apenas para a página 404 personalizada. |
| Ícones | **lucide-react** | Conjunto único de ícones, importados individualmente. |

**Por que Vite e não Next.js:** o portfólio é uma página estática, sem banco de dados, área logada ou renderização no servidor. O Vite entrega o mesmo resultado com menos peso e sem servidor Node em produção. Se no futuro entrarem rotas por projeto com SEO individual ou um blog, a migração para Next.js passa a fazer sentido.

---

## Instalação

Pré-requisitos: **Node.js 18 ou superior** e npm.

```bash
npm install
```

## Execução local

```bash
npm run dev       # ambiente de desenvolvimento em http://localhost:5173
npm run build     # gera a versão de produção na pasta dist/
npm run preview   # serve a pasta dist/ para conferência final
npm run lint      # checagem de tipos com TypeScript
```

---

## Como alterar os dados

Todo o conteúdo fica em `src/data/`, separado dos componentes visuais. **Nenhum texto precisa ser editado dentro de componente.**

| Arquivo | O que contém |
| --- | --- |
| `src/data/site.ts` | Nome, posicionamento, apresentação, e-mail, telefone, links, caminho do currículo, semestre atual, previsão de conclusão, URL do site. |
| `src/data/projects.ts` | Projetos e estudos de caso completos. |
| `src/data/skills.ts` | Competências por categoria e nível de uso. |
| `src/data/experience.ts` | Linha do tempo profissional. |
| `src/data/education.ts` | Formação acadêmica e técnica. |
| `src/data/repos.ts` | Lista local de repositórios (usada quando a API do GitHub não responde). |

### Placeholders

Tudo que começa com `INSERIR_` ainda não foi preenchido. A página trata esses valores de forma inteligente:

- botões de redes não configuradas aparecem **desabilitados**, e os de projeto sem link não aparecem;
- o e-mail pendente aparece destacado em âmbar;
- o telefone só aparece se for preenchido.

A lista completa do que falta está em [`PENDENCIAS.md`](./PENDENCIAS.md).

### Níveis das competências

Em `src/data/skills.ts`, cada tecnologia tem um `level`:

- `projeto` — já usada em projeto concreto (marcador ciano)
- `aprendendo` — em estudo (marcador âmbar)
- `complementar` — conhecimento de apoio (marcador cinza)

Não existem barras de porcentagem por decisão de projeto: elas não significam nada para quem avalia.

---

## Como adicionar um projeto

1. Abra `src/data/projects.ts`.
2. Copie um objeto inteiro do array `projects` e cole no fim (ou onde quiser que ele apareça — a ordem do array é a ordem da página).
3. Troque o `id` por um valor único.
4. Preencha os campos. Os obrigatórios estão tipados em `src/types/index.ts`, então o editor avisa se faltar algum.

Campos que merecem atenção:

- `status`: `'concluido' | 'em-desenvolvimento' | 'prototipo'` — controla o sinalizador do card.
- `categories`: usadas nos filtros. Só aparecem os filtros que têm ao menos um projeto.
- `visual`: ilustração gerada em SVG (`'fluxo-industrial' | 'terminal' | 'navegador' | 'formulario' | 'tabela'`).
- `image`: opcional. Coloque um print em `public/` e informe o caminho com a base do site (ex.: `` `${import.meta.env.BASE_URL}vagaradar.jpg` ``). Se a imagem falhar ao carregar, o desenho SVG entra no lugar automaticamente.
- `draft: true`: guarda o projeto no arquivo, mas tira da página.
- `caseStudy`: o estudo de caso exibido no modal de detalhes.

Para **remover** um projeto, basta apagar o objeto do array.

---

## Como substituir o currículo

Substitua `public/Felipe_Santos_Curriculo.pdf` pelo currículo real e preencha `resumePath` em `src/data/site.ts`. O arquivo que está lá hoje é apenas um marcador, por isso o campo está vazio e o botão não aparece.

---

## Formulário de contato

Por padrão o formulário **abre o aplicativo de e-mail do visitante** com os campos já preenchidos — funciona em qualquer hospedagem estática, sem back-end.

Para receber as mensagens direto na caixa de entrada, crie um formulário gratuito em [Formspree](https://formspree.io), [Getform](https://getform.io) ou serviço equivalente, copie `.env.example` para `.env` e preencha:

```
VITE_CONTACT_ENDPOINT=https://formspree.io/f/SEU_ID
```

Se estiver publicando na Vercel ou Netlify, cadastre a mesma variável no painel do projeto.

O formulário já inclui validação de todos os campos, mensagens de erro por campo, confirmação de envio e duas proteções contra spam: campo isca invisível e bloqueio de envios instantâneos.

---

## Integração com o GitHub

Preencha `githubUser` em `src/data/site.ts` com **apenas o nome de usuário** (sem a URL). A seção passa a buscar os repositórios mais recentes pela API pública.

A página nunca depende dessa chamada: se a API falhar, estiver fora do ar ou atingir o limite de requisições, a lista de `src/data/repos.ts` é exibida e um aviso discreto informa a origem dos dados.

---

## Deploy

A saída é estática (`dist/`), então qualquer uma das opções abaixo serve.

### Vercel

1. Suba o projeto para um repositório no GitHub.
2. Em [vercel.com](https://vercel.com), importe o repositório.
3. Framework: **Vite**. Build: `npm run build`. Diretório: `dist`.
4. O arquivo `vercel.json` já garante que a página 404 funcione.

### Netlify

1. Importe o repositório em [netlify.com](https://netlify.com).
2. O `netlify.toml` já traz o comando de build, a pasta publicada e o redirecionamento de rotas.

### GitHub Pages (em uso)

Cada push na `main` dispara `.github/workflows/pages.yml`, que gera o build e publica em <https://felipe-santos-dev.github.io/meu-portifolio/>.

Em **Settings → Pages**, a origem precisa ser **GitHub Actions**. Com "Deploy from a branch", o GitHub serve o código-fonte sem build e a página abre em branco.

Se o repositório mudar de nome, atualize `base` em `vite.config.ts`, os caminhos de `public/404.html` e as URLs de `index.html` e `src/data/site.ts`. Para publicar na Vercel ou na Netlify, use `base: '/'`.

---

## Estrutura de pastas

```
.
├── public/                     # arquivos servidos como estão
│   ├── Felipe_Santos_Curriculo.pdf
│   ├── favicon.svg
│   ├── og-image.png            # imagem de compartilhamento (1200x630)
│   └── 404.html
├── src/
│   ├── components/             # componentes reutilizáveis
│   │   ├── Badge.tsx           # status, tecnologias, competências, pendências
│   │   ├── Button.tsx          # botão e link com as mesmas variantes
│   │   ├── ContactForm.tsx
│   │   ├── FlowTrail.tsx       # sequência de etapas de um fluxo
│   │   ├── Navbar.tsx
│   │   ├── ProjectCard.tsx
│   │   ├── ProjectModal.tsx    # estudo de caso completo
│   │   ├── ProjectVisual.tsx   # ilustrações SVG dos cards
│   │   ├── Section.tsx         # seção com revelação ao rolar
│   │   ├── SectionTitle.tsx
│   │   ├── SignalFlow.tsx      # diagrama do topo da página
│   │   └── ...
│   ├── data/                   # todo o conteúdo editável
│   ├── hooks/                  # tema, seção ativa, redução de movimento
│   ├── lib/                    # utilidades e chamada à API do GitHub
│   ├── pages/                  # Home e 404
│   ├── sections/               # blocos da página inicial
│   ├── types/                  # tipos compartilhados
│   ├── App.tsx
│   ├── index.css               # tokens de cor e estilos base
│   └── main.tsx
├── index.html                  # SEO, Open Graph, dados estruturados, fontes
├── tailwind.config.js
└── vite.config.ts
```

---

## Acessibilidade e desempenho

O que já está implementado:

- HTML semântico (`header`, `nav`, `main`, `section`, `article`, `footer`) e hierarquia correta de títulos
- link "Pular para o conteúdo" e navegação completa por teclado
- foco visível em todos os elementos interativos
- modal com foco preso, fechamento por `Esc` e retorno do foco ao elemento de origem
- `label` em todos os campos e erros associados por `aria-describedby`
- textos alternativos e descrição nos diagramas em SVG
- contraste conferido nos dois temas
- `prefers-reduced-motion` respeitado em todas as animações
- imagens com `loading="lazy"`, dimensões declaradas e tratamento de falha de carregamento
- ilustrações em SVG no lugar de fotos pesadas: nada de vídeo ou biblioteca de animação

Sobre as fontes: elas são carregadas do Google Fonts com `preconnect` e `display=swap`. Para ganhar alguns pontos no Lighthouse, é possível baixar os arquivos `.woff2`, colocá-los em `public/fonts/` e declará-los com `@font-face` em `src/index.css`, removendo o `<link>` do `index.html`.

---

## Confidencialidade

Nenhuma informação interna de empresa aparece no portfólio: sem diagramas reais, fotos de planta, dados de cliente, documentos ou código de terceiros. As descrições das atividades profissionais são genéricas por escolha, e devem continuar assim ao serem editadas.
