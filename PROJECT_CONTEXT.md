# PROJECT_CONTEXT.md

## 1. Visão geral

**Nome:** React Template

**Repositório:** `react-template`

**Objetivo:** fornecer uma base frontend reutilizável para iniciar aplicações web utilizando React, Vite e TypeScript.

O projeto deve funcionar como um ponto de partida para diferentes aplicações, permitindo evoluções conforme as necessidades de cada projeto.

A estrutura deve permanecer simples e organizada, sem implementar antecipadamente funcionalidades que não fazem parte do objetivo atual.

Este repositório é um template frontend. Não representa uma aplicação de negócio específica.

## 2. Stack tecnológica

### Tecnologias principais

| Tecnologia | Utilização |
|---|---|
| React | Biblioteca para construção da interface |
| TypeScript | Tipagem estática |
| Vite | Ambiente de desenvolvimento e build |
| Tailwind CSS v4 | Estilização |
| ESLint | Análise estática e qualidade do código |
| npm | Gerenciamento de dependências |

As versões efetivamente instaladas devem ser consultadas no `package.json` e no lockfile.

Não manter números de versão duplicados neste documento.

### Decisões tecnológicas

- React + Vite como base do frontend.
- TypeScript para desenvolvimento tipado.
- Tailwind CSS v4 como solução principal de estilização.
- ESLint para padronização e identificação de problemas.
- Não utilizar Next.js neste template.
- Não adicionar backend à estrutura atual sem uma decisão arquitetural específica.
- Não introduzir bibliotecas adicionais sem necessidade comprovada.
- Utilizar a API Fetch nativa para requisições HTTP simples.
- Não incluir Axios como dependência padrão; adicionar somente quando houver necessidade comprovada.
- React Router DOM para gerenciamento de rotas da aplicação.


## 3. Estrutura atual

Estrutura atual do projeto:

```text
react-template/
├── public/
│   └── favicon.svg
├── src/
│   ├── layouts/
│   │   └── MainLayout.tsx
│   ├── pages/
│   │   ├── AboutPage.tsx
│   │   ├── HomePage.tsx
│   │   └── NotFoundPage.tsx
│   ├── routes/
│   │   └── index.tsx
│   ├── App.tsx
│   ├── index.css
│   └── main.tsx
├── index.html
├── package.json
├── package-lock.json
├── vite.config.ts
└── ...
```

A estrutura acima representa os arquivos conhecidos durante a documentação. Deve ser conferida no repositório antes de qualquer alteração.

Não assumir que todos os diretórios ou arquivos ilustrativos continuam presentes.

### Responsabilidade dos principais arquivos

- `src/main.tsx`: ponto de entrada da aplicação e configuração do BrowserRouter.
- `src/App.tsx`: componente principal e integração com as rotas.
- `src/routes/index.tsx`: definição das rotas da aplicação.
- `src/layouts/`: layouts compartilhados entre páginas.
- `src/pages/`: páginas da aplicação.
- `src/index.css`: estilos globais e importação do Tailwind CSS.
- `public/`: recursos estáticos acessíveis publicamente.
- `index.html`: documento HTML principal da aplicação.
- `vite.config.ts`: configuração do Vite.
- `tsconfig.json`: configuração do TypeScript.
- `package.json`: dependências e scripts disponíveis.

Novos diretórios devem ser criados conforme a necessidade real do projeto.

Não estabelecer uma estrutura obrigatória de componentes, páginas, hooks ou serviços antes de existir uma demanda concreta.

## 4. Convenções de desenvolvimento

### Componentes

- Utilizar componentes funcionais React.
- Manter responsabilidades bem definidas.
- Priorizar componentes pequenos e legíveis.
- Evitar componentes excessivamente acoplados.
- Criar componentes reutilizáveis quando houver benefício concreto.

### Tipagem

- Utilizar TypeScript em todo o código da aplicação.
- Definir tipos e interfaces para propriedades e estruturas de dados.
- Evitar `any`, salvo exceções justificadas.
- Tratar valores opcionais e nulos adequadamente.

### Hooks

- Utilizar Hooks conforme as regras do React.
- Evitar estados redundantes.
- Não utilizar `useEffect` para situações que podem ser resolvidas diretamente durante a renderização ou por eventos.
- Manter a lógica de estado próxima do componente responsável.

### Estilização

- Utilizar Tailwind CSS v4 como abordagem principal.
- Manter consistência visual.
- Utilizar CSS convencional quando houver justificativa.
- Priorizar responsividade e acessibilidade.

### Idioma e nomenclatura

- Documentação técnica: português.
- Código, identificadores, nomes de arquivos e variáveis: inglês.
- Nomes de componentes: PascalCase.
- Variáveis e funções: camelCase.
- Constantes: conforme a convenção adotada no contexto de cada implementação.

## 5. Scripts e comandos

Consultar `package.json` antes de executar comandos para confirmar os scripts disponíveis.

Comandos principais:

```bash
# Instalar dependências
npm install

# Iniciar ambiente de desenvolvimento
npm run dev

# Executar análise estática
npm run lint

# Gerar build de produção
npm run build
```

Outros comandos podem ser adicionados conforme a necessidade, desde que exista justificativa.

## 6. Qualidade e validação

O projeto deve manter condições básicas de qualidade:

- Código organizado e legível.
- Tipagem TypeScript consistente.
- Ausência de erros de lint.
- Build de produção funcionando.
- Dependências justificadas e atualizadas de maneira controlada.
- Interface responsiva.
- Boas práticas de acessibilidade.
- Cuidados com segurança no frontend.

Verificações utilizadas:

```bash
npm audit
npm ls --depth=0
npm run lint
npm run build
```

### Estado da última verificação registrada

Na verificação realizada em 26/11/2026:

- `npm audit`: 0 vulnerabilidades encontradas.
- `npm ls --depth=0`: dependências instaladas verificadas.
- `npm run lint`: executado.
- `npm run build`: executado.

Esse registro representa o resultado daquela verificação, não uma garantia permanente do estado do projeto.

## 7. Segurança

- Não versionar segredos ou credenciais.
- Não armazenar informações sensíveis em variáveis `VITE_*`.
- Manter arquivos de ambiente fora do controle de versão quando contiverem informações privadas.
- Validar dados externos.
- Evitar dependências desnecessárias.
- Avaliar vulnerabilidades antes de adicionar ou atualizar pacotes.

## 8. Escopo atual

O projeto está sendo desenvolvido como um template frontend reutilizável.

### Incluído no escopo

- React.
- Vite.
- TypeScript.
- Tailwind CSS.
- Configuração de desenvolvimento.
- Configuração de build.
- Padronização de código.
- Organização inicial da estrutura.
- Documentação técnica.
- Boas práticas de desenvolvimento.
- React Router DOM.

### Não implementado ou não definido como padrão

Os itens abaixo não devem ser considerados funcionalidades existentes:

- Backend integrado.
- API própria.
- Banco de dados.
- Supabase.
- Autenticação.
- Autorização.
- Gerenciamento global de estado.
- Axios.
- Integrações com inteligência artificial.
- Arquitetura de serviços.
- Camadas específicas de negócio.
- Estratégia de testes automatizados.

Essas tecnologias e funcionalidades poderão ser incorporadas em projetos que utilizarem o template, mediante avaliação de necessidade.

Não devem ser adicionadas antecipadamente apenas para tornar o template mais completo.

## 9. Diretrizes para evolução

A evolução do template deve seguir os seguintes princípios:

1. Implementar somente o que possui utilidade comprovada.
2. Preservar a simplicidade da estrutura.
3. Evitar dependências e abstrações prematuras.
4. Priorizar manutenção e facilidade de entendimento.
5. Manter compatibilidade entre as tecnologias utilizadas.
6. Atualizar a documentação quando decisões relevantes forem modificadas.
7. Não transformar o template em uma aplicação de negócio específica.

O template deve oferecer uma base consistente, mas permitir que cada projeto derivado escolha sua própria arquitetura conforme os requisitos.

## 10. Fonte da verdade

Em caso de divergência, utilizar a seguinte ordem de referência:

1. Código-fonte e configurações atuais.
2. `package.json` e lockfile.
3. Configurações das ferramentas.
4. `PROJECT_CONTEXT.md`.
5. Documentação complementar.

Este documento deve acompanhar a evolução real do repositório e não antecipar funcionalidades ou decisões ainda não implementadas.