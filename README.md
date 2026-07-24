# TECH STORE API

## Iniciando o projeto

Instalações de dependências e configurações:

- Criação do projeto inicial: `npm init -y`
- Instalação do **Express** em produção: `npm install express`
- Instalações em ambiente de desenvolvimento,`- D` no CLI:
  - typescript
  - ts-node
  - nodemon
  - @types/express
  - @types/node
  - CLI = `npm install -D typescript ts-node nodemon @types/express @types/node`

| Pacote | Finalidade |
| --- | --- |
| typescript | Compilador TypeScript para JavaScript |
| ts-node | Executa arquivos .ts diretamente sem compilar antes |
| nodemon | Reinicia o servidor automaticamente a cada alteração |
| @types/express | Tipagens TypeScript para o Express |
| @types/node | Tipagens TypeScript para as APIs do Node.js |

> O **-D** (ou --save-dev) indica que são dependências apenas para o desenvolvimento, não sendo necessárias em produção — por isso não vão para o 'dependencies', mas sim para o 'devDependencies' no package.json.

- Iniciar o projeto com TS: `npx tsc --init`. Cria o arquivo `tsconfig.json`

### 📂 tsconfi.json

- Descomentar `// "rootDir": "./src"` e `// "outDir": "./dist"`, para compilar a partir do JS

```js
  "compilerOptions": {
    // File Layout
    "rootDir": "./src",
    "outDir": "./dist",
```

### 📂 package.json

Configuração inicial dos parâmetro `main` e `script`:

```js
  "main": "dist/server.js",
  "scripts": {
    "dev": "nodemon src/server.ts", //Inicia o servidor em modo de desenvolvimento
    "build": "tsc",                 //Compila todo o projeto TS p/ JS usando o compilador tsc (TypeScript Compiler), gerando os arquivos finais na pasta dist/.
    "start": "node dist/server.js"  //Inicia o servidor em modo de produção, executando o arquivo JavaScript já compilado (dist/server.js) com o Node.js.
  },
```
