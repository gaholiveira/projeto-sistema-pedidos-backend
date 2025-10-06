# Backend API

API backend desenvolvida em **Node.js** com **Express** e **Prisma ORM**.
Projetada para integração com banco de dados relacional (PostgreSQL), escalável e de fácil manutenção.

---

## Tecnologias

* Node.js
* Express
* Prisma ORM
* dotenv
* CORS
* Nodemon (desenvolvimento)

---

## Documentação da API

A API possui documentação interativa via **Swagger**:

* URL: [http://localhost:3333/api-docs](http://localhost:3333/api-docs)
* Permite testar todos os endpoints (clientes, produtos e pedidos).
* Desenvolvido com `swagger-jsdoc` e `swagger-ui-express`.

---

## Instalação

```bash
git clone https://github.com/seu-usuario/backend.git
cd backend
npm install
```

---

## Configuração

Crie `.env` com base em `.env.example`:

```env
# Configuração da conexão com banco PostgreSQL
DATABASE_URL="postgresql://<USUARIO>:<SENHA>@<HOST>:<PORTA>/<BANCO>?schema=public"

# Porta que o backend vai rodar
API_PORT=3333
```

Exemplo local:

```env
DATABASE_URL="postgresql://postgres:admin@localhost:5432/pedidos_db?schema=public"
API_PORT=3333
```

---

## Estrutura de Pastas

```
backend/
├── node_modules/
├── prisma/
│   └── schema.prisma
├── src/
│   ├── controllers/
│   ├── database/
│   ├── generated/
│   ├── routes/
│   ├── prisma.js
│   └── server.js
├── .env
├── .env.example
├── .gitignore
├── package-lock.json
├── package.json
└── README.md
```

---

## Execução

### Desenvolvimento

```bash
npm run dev
```

### Produção

```bash
node src/server.js
```

---

## Scripts

| Comando       | Descrição                               |
| ------------- | --------------------------------------- |
| `npm install` | Instala dependências                    |
| `npm run dev` | Inicia servidor em modo desenvolvimento |
| `npm test`    | Executa testes (não configurados)       |

---

## Banco de Dados (Prisma)

* Criar o schema e gerar client:

```bash
npx prisma migrate dev
```

* Acessar interface visual do banco:

```bash
npx prisma studio
```

---

## Dependências Principais

* **express** — framework web.
* **cors** — habilita CORS.
* **dotenv** — variáveis de ambiente.
* **@prisma/client** — client Prisma.
* **nodemon** — reinicia servidor automaticamente.

---

## Licença

Licença **ISC**.

---

## Autor

Gabriel Oliveira — [GitHub](https://github.com/gaholiveira)
