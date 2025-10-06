require('dotenv').config();
const express = require('express');
const cors = require('cors');
const routes = require('./routes/routes');

const app = express();
const port = process.env.API_PORT || 3333;

const setupSwagger = require('./swagger');
// Permite acessar documentação da API em http://localhost:3333/api-docs
setupSwagger(app);

app.use(cors());
app.use(express.json());
app.use(routes);

app.get('/', (req, res) => {
  res.send('API de Pedidos está funcionando!');
});

app.listen(port, () => {
  console.log(`✅ Servidor rodando na porta ${port}`);
});

app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ error: 'Ocorreu um erro interno no servidor.' });
});
