# Cenários de Teste — Rotas da API

Este documento descreve os cenários de teste para cada rota da TechStore API, incluindo request esperado, response esperada e validações.

> **Base URL:** `http://localhost:3000`

---

## 1. GET `/healthcheck`

Verificação de saúde da API.

### Cenário 1.1 — Resposta bem-sucedida

```http
GET /healthcheck HTTP/1.1
Host: localhost:3000
```

**Response:**

```json
Status: 200 OK
{
  "message": "API TechStore funcionando!"
}
```

| Validação | Esperado |
| ---------- | --------- |
| Status code | `200` |
| Content-Type | `application/json` |
| Campo `message` existe | `true` |
| Campo `message` é string | `true` |

---

## 2. GET `/sobre`

Retorna informações da empresa e versão da API.

### Cenário 2.1 — Resposta bem-sucedida

```http
GET /sobre HTTP/1.1
Host: localhost:3000
```

**Response:**

```json
Status: 200 OK
{
  "empresa": "TechStore",
  "versao": "1.0.0",
  "tecnologia": "Node.js, Express e Typescript"
}
```

| Validação | Esperado |
| ---------- | --------- |
| Status code | `200` |
| Content-Type | `application/json` |
| Campo `empresa` | `"TechStore"` |
| Campo `versao` | `"1.0.0"` |
| Campo `tecnologia` | `"Node.js, Express e Typescript"` |

---

## 3. GET `/produtos`

Retorna a lista de produtos disponíveis.

### Cenário 3.1 — Resposta bem-sucedida

```http
GET /produtos HTTP/1.1
Host: localhost:3000
```

**Response:**

```json
Status: 200 OK
[
  {
    "id": 1,
    "nome": "Notebook Gamer",
    "preco": 5000.00
  },
  {
    "id": 2,
    "nome": "Teclado Gamer",
    "preco": 489.99
  }
]
```

| Validação | Esperado |
| ---------- | --------- |
| Status code | `200` |
| Content-Type | `application/json` |
| Tipo da resposta | `array` |
| Quantidade de itens | `>= 2` |
| Cada item tem `id` | `true` (number) |
| Cada item tem `nome` | `true` (string) |
| Cada item tem `preco` | `true` (number) |
| `preco` >= 0 | `true` |

### Cenário 3.2 — Lista não vazia

| Validação | Esperado |
| ---------- | --------- |
| `Array.isArray(response)` | `true` |
| `response.length > 0` | `true` |

---

## 4. GET `/clientes`

Retorna a lista de clientes cadastrados.

### Cenário 4.1 — Resposta bem-sucedida

```http
GET /clientes HTTP/1.1
Host: localhost:3000
```

**Response:**

```json
Status: 200 OK
[
  {
    "nome": "Felipe",
    "email": "felipe.email.com"
  },
  {
    "nome": "Ana",
    "email": "ana.silva.email.com"
  }
]
```

| Validação | Esperado |
| ---------- | --------- |
| Status code | `200` |
| Content-Type | `application/json` |
| Tipo da resposta | `array` |
| Quantidade de itens | `>= 2` |
| Cada item tem `nome` | `true` (string) |
| Cada item tem `email` | `true` (string) |

---

## 5. GET `/categorias`

Retorna a lista de categorias disponíveis.

### Cenário 5.1 — Resposta bem-sucedida

```http
GET /categorias HTTP/1.1
Host: localhost:3000
```

**Response:**

```json
Status: 200 OK
[
  "Eletrônicos",
  "Eletrodomésticos",
  "Jogos e Consoles"
]
```

| Validação | Esperado |
| ---------- | --------- |
| Status code | `200` |
| Content-Type | `application/json` |
| Tipo da resposta | `array` |
| Quantidade de itens | `>= 3` |
| Cada item é string | `true` |

---

## 6. GET `/status`

Retorna os status possíveis de pedido.

### Cenário 6.1 — Resposta bem-sucedida

```http
GET /status HTTP/1.1
Host: localhost:3000
```

**Response:**

```json
Status: 200 OK
[
  {
    "status": "Aguardando pagamento"
  },
  {
    "status": "Em trânsito"
  },
  {
    "status": "Entregue"
  }
]
```

| Validação | Esperado |
| ---------- | --------- |
| Status code | `200` |
| Content-Type | `application/json` |
| Tipo da resposta | `array` |
| Quantidade de itens | `>= 3` |
| Cada item tem `status` | `true` (string) |

---

## 7. Cenários transversais (qualquer rota)

### Cenário 7.1 — Rota inexistente

```http
GET /rota-inexistente HTTP/1.1
Host: localhost:3000
```

**Response esperada:**

```json
Status: 404 Not Found
```

### Cenário 7.2 — Método HTTP não permitido

```http
POST /healthcheck HTTP/1.1
Host: localhost:3000
Content-Type: application/json
```

**Response esperada:**

```json
Status: 404 Not Found
```

> O Express 5 retorna 404 para métodos não registrados em uma rota (diferente do Express 4 que retornava 404 genérico).

### Cenário 7.3 — Resposta com Content-Type correto

| Rota | Content-Type esperado |
| ---- | -------------------- |
| `/healthcheck` | `application/json` |
| `/sobre` | `application/json` |
| `/produtos` | `application/json` |
| `/clientes` | `application/json` |
| `/categorias` | `application/json` |
| `/status` | `application/json` |

---

## Como executar os testes

### Manualmente (Postman / Insomnia / curl)

```bash
# Healthcheck
curl http://localhost:3000/healthcheck

# Sobre
curl http://localhost:3000/sobre

# Produtos
curl http://localhost:3000/produtos

# Clientes
curl http://localhost:3000/clientes

# Categorias
curl http://localhost:3000/categorias

# Status
curl http://localhost:3000/status
```

### Com ferramenta de teste (sugestão futura)

Para automatizar, considerar adicionar:

- **Testes de integração:** Supertest + Jest/Vitest
- **Testes de contrato:** validação de schema com Zod ou Joi

Exemplo com Supertest:

```typescript
import request from "supertest";
import app from "../app.js";

describe("GET /healthcheck", () => {
  it("deve retornar 200 e mensagem de sucesso", async () => {
    const response = await request(app).get("/healthcheck");
    expect(response.status).toBe(200);
    expect(response.body.message).toBe("API TechStore funcionando!");
  });
});
```
