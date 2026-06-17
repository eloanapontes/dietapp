# Frontend

Aplicação React + TypeScript + Vite usada no projeto Dieta na Mão / Web Diet.

## Visão geral

O frontend concentra a experiência do usuário para:

- autenticação com login e cadastro
- acesso ao painel principal após autenticação
- visualização e edição de perfil
- criação de dietas e seleção de alimentos
- consulta ao histórico de dietas

## Tecnologias

- React 19
- TypeScript
- Vite
- React Router
- Axios
- Playwright para testes end-to-end
- Husky para automação de hooks

## Scripts

Dentro da pasta `projetofrontend`, use:

- `npm run dev` para iniciar o ambiente de desenvolvimento
- `npm run build` para gerar a versão de produção
- `npm run lint` para verificar o código com ESLint
- `npm run preview` para pré-visualizar a build
- `npm run test:e2e` para executar os testes de navegador
- `npm run test:e2e:ui` para abrir a execução do Playwright em modo visual

## Configuração

Crie um arquivo `.env` local na pasta `projetofrontend` usando o arquivo `.env.example` como base.

Exemplo esperado:

```env
VITE_API_URL=/api
```

Em ambiente com Nginx, o frontend consome a API pelo mesmo host, então não precisa apontar para `localhost:3001` no código.

## Testes

Os testes de navegador ficam em [tests](tests) e foram preparados com Playwright.

Hoje o projeto tem um smoke test básico para validar carregamento inicial e navegação principal. A estrutura está pronta para ampliar os cenários de login, cadastro e fluxos completos de interface.

## Hooks e automação

O projeto possui Husky configurado no repositório raiz para apoiar validações antes de commit e push.

## Entrega

Este frontend foi organizado para trabalhar com:

- `docker-compose.yml` na raiz do projeto
- Nginx com HTTPS e redirecionamento
- rede isolada para comunicação interna com a API

## Observação

Este README foi mantido enxuto para servir como guia de execução e testes do frontend, sem repetir documentação já presente na raiz do projeto.
