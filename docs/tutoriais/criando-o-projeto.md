# Criando o Projeto — Guia para Estudantes

Este tutorial ensina como criar a TechStore API do zero. São apresentadas duas abordagens:

1. **Forma manual** — cada passo explicado detalhadamente (como foi feito originalmente)
2. **Forma atual** — comandos enxutos refletindo o estado atual do projeto

---

## Forma 1 — Passo a passo manual (explicada)

Essa abordagem é ideal para quem está aprendendo e quer entender cada decisão.

### 1. Criar o projeto

```bash
mkdir techstore-api
cd techstore-api
npm init -y
```

O `npm init -y` cria o `package.json` com valores padrão.

### 2. Instalar o Express

```bash
npm install express
```

Express é o framework web que vamos usar para criar rotas HTTP.

### 3. Instalar dependências de desenvolvimento

```bash
npm install -D typescript ts-node nodemon @types/express @types/node
```

| Pacote | Finalidade |
| -------- | ---------- |
| `typescript` | Compilador TypeScript → JavaScript |
| `ts-node` | Executa `.ts` direto sem compilar antes |
| `nodemon` | Reinicia o servidor a cada alteração |
| `@types/express` | Tipagens do Express para TypeScript |
| `@types/node` | Tipagens das APIs do Node.js para TypeScript |

> O `-D` (ou `--save-dev`) indica que são dependências apenas para desenvolvimento — ficam em `devDependencies`, não no `dependencies`.

### 4. Inicializar o TypeScript

```bash
npx tsc --init
```

Cria o arquivo `tsconfig.json`. Descomente as linhas para configurar as pastas:

```jsonc
{
  "compilerOptions": {
    "rootDir": "./src",    // Pasta de origem (código TS)
    "outDir": "./dist",    // Pasta de destino (código JS compilado)
    // ...outras opções
  }
}
```

### 5. Configurar o `package.json`

Edite os campos `main` e `scripts`:

```jsonc
{
  "main": "dist/server.js",
  "scripts": {
    "dev": "nodemon src/server.ts",
    "build": "tsc",
    "start": "node dist/server.js"
  }
}
```

| Script | O que faz |
| -------- | --------- |
| `dev` | Inicia o servidor em modo desenvolvimento com hot-reload |
| `build` | Compila todo o projeto TS para JS na pasta `dist/` |
| `start` | Inicia o servidor em produção usando o JS compilado |

### 6. Criar a estrutura de pastas

```
src/
├── routes/
│   └── index.routes.ts
├── app.ts
└── server.ts
```

### 7. Criar os arquivos

**`src/server.ts`** — Ponto de entrada, inicia o servidor:

```typescript
import app from "./app.js";

const PORT = 3000;

app.listen(PORT, () => {
    console.log(`Servidor rodando na porta ${PORT}`);
});
```

**`src/app.ts`** — Configura o Express e registra rotas/middlewares:

```typescript
import express, { type Express } from "express";
import routes from "./routes/index.routes.js";

const app: Express = express();

app.use(express.json());   // Middleware para interpreting JSON no body das requisições
app.use(routes);           // Registra todas as rotas

export default app;
```

**`src/routes/index.routes.ts`** — Define as rotas da API:

```typescript
import { Router } from "express";
import type { Request, Response } from "express";

const routes = Router();

routes.get("/healthcheck", (req: Request, res: Response) => {
    res.status(200).json({ message: "API TechStore funcionando!" });
});

routes.get("/sobre", (req: Request, res: Response) => {
    res.status(200).json({
        empresa: "TechStore",
        versao: "1.0.0",
        tecnologia: "Node.js, Express e Typescript"
    });
});

routes.get("/produtos", (req: Request, res: Response) => {
    const produtos = [
        { id: 1, nome: "Notebook Gamer", preco: 5000.00 },
        { id: 2, nome: "Teclado Gamer", preco: 489.99 }
    ];
    res.status(200).json(produtos);
});

routes.get("/clientes", (req: Request, res: Response) => {
    const clientes = [
        { nome: "Felipe", email: "felipe.email.com" },
        { nome: "Ana", email: "ana.silva.email.com" }
    ];
    res.status(200).json(clientes);
});

routes.get("/categorias", (req: Request, res: Response) => {
    const categorias = ["Eletrônicos", "Eletrodomésticos", "Jogos e Consoles"];
    res.status(200).json(categorias);
});

routes.get("/status", (req: Request, res: Response) => {
    const status = [
        { status: "Aguardando pagamento" },
        { status: "Em trânsito" },
        { status: "Entregue" }
    ];
    res.status(200).json(status);
});

export default routes;
```

### 8. Adicionar ao `.gitignore`

```
node_modules/
.env
```

### 9. Iniciar o servidor

```bash
npm run dev
```

Acesse `http://localhost:3000/healthcheck` para confirmar.

---

## Forma 2 — Comandos enxutos (estado atual do projeto)

Para quem já tem experiência e quer montar o projeto rapidamente.

### Setup

```bash
mkdir techstore-api && cd techstore-api
npm init -y
npm install express
npm install -D typescript tsx @types/express @types/node
npx tsc --init
```

> **Nota:** O projeto atual usa `tsx` em vez de `ts-node` + `nodemon`. O `tsx watch` faz hot-reload nativamente, sem precisar de outro pacote.

### `package.json` (mínimo)

```jsonc
{
  "main": "dist/server.js",
  "type": "module",
  "scripts": {
    "dev": "tsx watch src/server.ts",
    "build": "tsc",
    "start": "node dist/server.js"
  }
}
```

### `tsconfig.json` (mínimo)

```jsonc
{
  "compilerOptions": {
    "rootDir": "./src",
    "outDir": "./dist",
    "module": "nodenext",
    "target": "esnext",
    "strict": true,
    "verbatimModuleSyntax": true,
    "isolatedModules": true,
    "skipLibCheck": true
  }
}
```

### `.gitignore`

```
node_modules/
.env
```

### Estrutura final

```
src/
├── routes/
│   └── index.routes.ts
├── app.ts
└── server.ts
```

### Iniciar

```bash
npm run dev
```

---

## Diferenças entre as duas abordagens

| Aspecto | Forma 1 (manual) | Forma 2 (atual) |
| ------- | ----------------- | ---------------- |
| Hot-reload | `nodemon` + `ts-node` | `tsx watch` (1 pacote) |
| Tipo de módulo | CommonJS (padrão) | ESM (`"type": "module"`) |
| Extensão nos imports | Opcional | Obrigatório (`.js`) |
| Pacotes dev | 5 | 3 |

A forma atual é mais enxuta porque o `tsx` substitui tanto o `ts-node` quanto o `nodemon`, e o ESM (`"type": "module"`) é o padrão moderno do Node.js.
