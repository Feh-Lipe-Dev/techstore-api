# TechStore API

API REST para gerenciamento de uma loja de tecnologia, construída com **Node.js**, **Express** e **TypeScript**.

---

## Funcionalidades

| Método | Rota | Descrição |
| ------- | ---- | --------- |
| GET | `/healthcheck` | Verificação de saúde da API |
| GET | `/sobre` | Informações da empresa e versão |
| GET | `/produtos` | Listagem de produtos |

---

## Tecnologias

| Tecnologia | Versão | Finalidade |
| ---------- | ------ | ---------- |
| Node.js | — | Runtime JavaScript |
| Express | ^5.2.1 | Framework web |
| TypeScript | ^7.0.2 | Tipagem estática |
| tsx | 4.19.0 | Execução direta de TS no desenvolvimento |

---

## Pré-requisitos

- [Node.js](https://nodejs.org/) (versão 18+)
- npm (vem junto com o Node.js)

---

## Instalação e execução

```bash
# 1. Clonar o repositório
git clone https://github.com/Feh-Lipe-Dev/techstore-api.git
cd techstore-api

# 2. Instalar dependências
npm install

# 3. Iniciar em modo de desenvolvimento
npm run dev
```

O servidor estará disponível em `http://localhost:3000`.

---

## Scripts

| Script | Comando | Descrição |
| -------- | ------- | --------- |
| Desenvolvimento | `npm run dev` | Inicia o servidor com hot-reload via tsx watch |
| Build | `npm run build` | Compila TypeScript para JavaScript na pasta `dist/` |
| Produção | `npm start` | Inicia o servidor a partir dos arquivos compilados |

---

## Estrutura do projeto

```
techstore-api/
├── src/
│   ├── routes/
│   │   └── index.routes.ts    # Definição de todas as rotas
│   ├── app.ts                 # Configuração do Express
│   └── server.ts              # Inicialização do servidor
├── docs/
│   ├── tutoriais/
│   │   └── criando-o-projeto.md   # Tutorial para estudantes
│   └── testes/
│       └── cenarios-rotas.md      # Cenários de teste das rotas
├── .gitignore
├── package.json
├── tsconfig.json
└── README.md
```

---

## Licença

ISC
