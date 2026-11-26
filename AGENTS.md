# AGENTS.md

## Objetivo

Este arquivo define as instruções obrigatórias para agentes de IA que trabalham neste repositório.

Antes de executar qualquer tarefa, leia integralmente:

1. `AGENTS.md`
2. `PROJECT_CONTEXT.md`

O código, as configurações e as dependências atuais são a fonte da verdade sobre o estado do projeto.

Se a documentação divergir do código, informe a divergência antes de propor alterações e considere o comportamento real do projeto como referência.

## 1. Regras não negociáveis

### 1.1. Analisar antes de modificar

- Inspecione os arquivos relacionados à tarefa antes de propor alterações.
- Entenda a estrutura atual e como os componentes se relacionam.
- Verifique as dependências e configurações existentes.
- Identifique impactos em outras partes do projeto.
- Não faça alterações sem compreender o contexto.

### 1.2. Respeitar a arquitetura existente

- Preservar React, Vite e TypeScript.
- Respeitar a arquitetura e as decisões já estabelecidas.
- Não introduzir Next.js ou outro framework sem uma justificativa técnica e aprovação.
- Não adicionar bibliotecas ou ferramentas sem necessidade comprovada.
- Não criar diretórios, abstrações, camadas ou estruturas antecipadamente.
- Não alterar a arquitetura apenas por preferência pessoal.

### 1.3. Manter o código simples e organizado

- Priorizar componentes pequenos e com responsabilidades bem definidas.
- Evitar componentes excessivamente grandes.
- Evitar duplicação de código.
- Reutilizar componentes quando houver benefício real.
- Evitar abstrações prematuras.
- Manter a lógica de apresentação separada de regras de negócio quando isso melhorar a organização.
- Não concentrar toda a aplicação em `App.tsx`.
- Utilizar TypeScript de forma consistente.
- Evitar `any`. Exceções devem ter justificativa técnica.

### 1.4. Dependências

- Não instalar dependências sem necessidade justificada.
- Antes de adicionar uma biblioteca, verificar se a funcionalidade pode ser resolvida adequadamente com os recursos existentes.
- Considerar manutenção, segurança, tamanho do bundle e compatibilidade.
- Não remover ou atualizar dependências sem avaliar os impactos.
- Preservar o gerenciador de pacotes e o lockfile existentes.

### 1.5. Segurança

- Nunca inserir credenciais, tokens, senhas ou chaves privadas no código.
- Nunca versionar arquivos `.env` com informações sensíveis.
- Respeitar as configurações existentes de `.gitignore`.
- Utilizar variáveis de ambiente para configurações que não devem ser fixadas no código.
- Considerar que variáveis `VITE_*` são expostas ao navegador e não podem armazenar segredos.
- Validar dados externos antes de utilizá-los.
- Evitar exposição desnecessária de informações e dados sensíveis.

### 1.6. Escopo e aprovações

- Modificar somente os arquivos necessários para atender à solicitação.
- Não realizar refatorações não solicitadas.
- Não introduzir funcionalidades adicionais por iniciativa própria.
- Não alterar configurações de build, dependências ou arquitetura sem justificativa.
- Mudanças estruturais relevantes devem ser apresentadas e aprovadas antes da implementação.
- Se identificar um problema fora do escopo, informe separadamente.

## 2. Padrões de desenvolvimento

### React

- Priorizar componentes funcionais e Hooks.
- Respeitar as regras de utilização dos Hooks.
- Evitar efeitos colaterais desnecessários.
- Evitar estados redundantes.
- Utilizar propriedades (`props`) com tipagem explícita.
- Manter componentes reutilizáveis somente quando houver necessidade real.

### TypeScript

- Priorizar tipagem explícita e segura.
- Evitar `any`.
- Utilizar tipos e interfaces de maneira consistente.
- Evitar conversões de tipo desnecessárias.
- Tratar valores potencialmente nulos ou indefinidos.

### Estilização

- Utilizar Tailwind CSS como abordagem principal.
- Preservar a configuração atual do Tailwind CSS v4.
- CSS convencional pode ser utilizado quando houver justificativa.
- Evitar estilos duplicados e conflitos entre classes.
- Priorizar responsividade e consistência visual.

### Acessibilidade

- Utilizar elementos HTML semanticamente adequados.
- Garantir navegação por teclado quando aplicável.
- Utilizar labels em campos de formulário.
- Fornecer textos alternativos para imagens relevantes.
- Manter contraste e estados visuais adequados.
- Não depender exclusivamente de cores para transmitir informações.

### Tratamento de erros

- Não ocultar erros silenciosamente.
- Tratar estados de carregamento, sucesso e falha quando aplicável.
- Fornecer mensagens claras para situações que afetam o usuário.
- Evitar tratamento genérico de erros sem necessidade.

## 3. Processo obrigatório de trabalho

Para cada tarefa:

1. **Analisar:** ler a documentação e inspecionar o código relacionado.
2. **Planejar:** identificar os arquivos que precisam ser modificados e os impactos.
3. **Implementar:** executar somente as alterações necessárias.
4. **Validar:** executar as verificações disponíveis.
5. **Revisar:** conferir o resultado e identificar possíveis efeitos colaterais.
6. **Documentar:** atualizar `PROJECT_CONTEXT.md` quando houver mudanças relevantes na estrutura, stack ou decisões arquiteturais.

Não considerar uma tarefa concluída apenas porque o código foi escrito.

## 4. Validação obrigatória

Antes de concluir alterações:

- Executar `npm run lint`.
- Executar `npm run build`.

Quando aplicável, também:

- Executar os testes disponíveis.
- Verificar a tipagem TypeScript.
- Verificar a responsividade.
- Testar os fluxos afetados.
- Avaliar possíveis problemas de acessibilidade.
- Verificar impactos nas dependências e na segurança.

Não afirmar que uma validação foi realizada sem executá-la.

Se algum comando falhar, informar o erro e sua possível relação com as alterações.

Não modificar configurações ou desabilitar regras de lint apenas para fazer a validação passar.

## 5. Documentação

- Manter `PROJECT_CONTEXT.md` atualizado.
- Registrar decisões arquiteturais relevantes.
- Não duplicar informações desnecessariamente.
- Não documentar funcionalidades que ainda não existem como se estivessem implementadas.
- Não manter versões de dependências manualmente quando o `package.json` for a fonte mais confiável.

## 6. Entrega

Ao concluir uma tarefa, apresentar:

- Resumo do que foi realizado.
- Arquivos criados, modificados ou removidos.
- Decisões técnicas relevantes.
- Validações executadas e respectivos resultados.
- Problemas identificados ou pendências.

Se alguma decisão técnica exigir mudança de escopo, arquitetura ou dependências, explicar o motivo antes de implementá-la.

---

**Princípio geral:** priorizar soluções simples, seguras, sustentáveis e compatíveis com a arquitetura existente. O objetivo é evoluir o projeto sem adicionar complexidade desnecessária.