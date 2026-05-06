# Dio Bank

Aplicação front-end de banco digital desenvolvida com React, TypeScript e Vite, com autenticação simples e área de conta.

[![Deploy](https://img.shields.io/badge/Deploy-Netlify-00C7B7?logo=netlify&logoColor=white)](https://bankdeploy.netlify.app/)
[![React](https://img.shields.io/badge/React-19-20232A?logo=react)](https://react.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-6.x-3178C6?logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Vite](https://img.shields.io/badge/Vite-8-646CFF?logo=vite&logoColor=white)](https://vitejs.dev/)

## Deploy

Acesse a aplicação em produção:

- [https://bankdeploy.netlify.app/](https://bankdeploy.netlify.app/)

## Acesso demo

Use as credenciais abaixo para entrar na aplicação:

- **E-mail:** `lucas@dio.bank`
- **Senha:** `123456`

## Funcionalidades

- Login com validação de credenciais
- Persistência de sessão no navegador
- Visualização da conta e informações do usuário
- Rotas protegidas para páginas autenticadas

## Tecnologias

- React
- TypeScript
- Vite
- React Router
- Chakra UI
- Vitest

## Como rodar localmente

### Pré-requisitos

- Node.js instalado
- npm instalado

### Passos

```bash
npm install
npm run dev
```

Depois, abra:

- [http://localhost:5173](http://localhost:5173)

## Scripts disponíveis

- `npm run dev` - inicia o servidor de desenvolvimento
- `npm run build` - gera a build de produção
- `npm run test` - executa os testes automatizados
- `npm run lint` - executa o lint no projeto

## Estrutura de páginas

- `/` - página inicial (login)
- `/conta/:id` - visão principal da conta (rota protegida)
- `/conta/:id/info` - informações da conta (rota protegida)
