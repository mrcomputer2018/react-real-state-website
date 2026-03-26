# React Real State Website

Landing page de uma imobiliaria ficticia, desenvolvida com React, TypeScript e Vite.

Este projeto foi construido para demonstrar um fluxo moderno de front-end: componentes reutilizaveis, layout responsivo, carrossel de projetos, secao de depoimentos e formulario de contato com envio real de e-mail via EmailJS.

## Visao Geral

O aplicativo apresenta uma pagina unica com secoes de:

- Hero com CTA e navegacao por ancora.
- Sobre a marca com indicadores de negocio.
- Portifolio de projetos em carrossel.
- Depoimentos de clientes.
- Formulario de contato com feedback visual de sucesso/erro.
- Rodape com links institucionais e campo de newsletter.

## Preview das Funcionalidades

- Navegacao responsiva com menu mobile.
- Scroll por ancora entre secoes.
- Carrossel de cards de imoveis.
- UI com Tailwind CSS e componentes no estilo shadcn/ui.
- Toast notifications com Sonner.
- Integracao com EmailJS para envio de mensagens.

## Tecnologias Utilizadas

- React 18
- TypeScript
- Vite 5
- Tailwind CSS 4
- Radix UI (Label/Separator/Slot)
- Embla Carousel
- Lucide React
- Sonner
- EmailJS Browser
- ESLint

## Estrutura do Projeto

```text
src/
  assets/          # imagens e dados mockados
  components/      # secoes da pagina e componentes reutilizaveis
    commons/       # componentes compartilhados
    ui/            # componentes base de UI
  pages/           # paginas adicionais (ex.: signup)
  App.tsx          # composicao da pagina principal
  main.tsx         # ponto de entrada da aplicacao
```

## Como Executar Localmente

### 1. Pre-requisitos

- Node.js 18+ (recomendado)
- npm

### 2. Instalar dependencias

```bash
npm install
```

### 3. Configurar variaveis de ambiente

Crie um arquivo `.env` na raiz com as chaves do EmailJS:

```env
VITE_EMAILJS_SERVICE_ID=seu_service_id
VITE_EMAILJS_TEMPLATE_ID=seu_template_id
VITE_EMAILJS_PUBLIC_KEY=sua_public_key
```

### 4. Rodar em ambiente de desenvolvimento

```bash
npm run dev
```

### 5. Gerar build de producao

```bash
npm run build
```

### 6. Visualizar build local

```bash
npm run preview
```

## Scripts Disponiveis

- `npm run dev`: inicia servidor local com hot reload.
- `npm run build`: compila TypeScript e gera build de producao.
- `npm run preview`: sobe a versao buildada localmente.
- `npm run lint`: executa verificacao de lint.

## Competencias Demonstradas no Projeto

Para recrutadores, este projeto evidencia:

- Organizacao de codigo por componentes e responsabilidade.
- Integracao com servico externo (EmailJS).
- Dominio de UI responsiva com Tailwind CSS.
- Uso de estado com hooks do React.
- Boas praticas de setup com TypeScript, Vite e ESLint.

Para iniciantes, este repositorio serve como referencia para:

- Estruturacao de uma landing page real em React.
- Criacao de componentes reutilizaveis.
- Manipulacao de formularios controlados.
- Exibicao de notificacoes de feedback ao usuario.

## Pontos de Evolucao (Roadmap)

- Adicionar validacao com Zod + React Hook Form.
- Criar pagina de cadastro (signup) com roteamento.
- Substituir textos placeholder por conteudo de negocio.
- Criar testes de componentes.
- Adicionar deploy (Vercel/Netlify) e URL publica.

## Autor

Desenvolvido por Marcelo Ribeiro.

Se quiser, posso tambem preparar uma versao curta deste README voltada para portfolio (com bullets de impacto e espaco para link de deploy e LinkedIn).

