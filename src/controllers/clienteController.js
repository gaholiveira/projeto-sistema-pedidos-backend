const prisma = require('../prisma.js');

// Lista todos os clientes
const listarClientes = async (req, res) => {
  try {
    const clientes = await prisma.cliente.findMany({
      orderBy: { id: 'asc' }
    });
    res.status(200).json(clientes);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Cadastra um novo cliente
const cadastrarCliente = async (req, res) => {
  const { nome, email } = req.body;

  if (!nome || !email) {
    return res.status(400).json({ error: 'Nome e email são obrigatórios.' });
  }

  try {
    const novoCliente = await prisma.cliente.create({
      data: { nome, email }
    });

    res.status(201).json(novoCliente);
  } catch (error) {
    if (error.code === 'P2002') {
      return res.status(409).json({ error: 'Email já cadastrado.' });
    }

    res.status(500).json({ error: error.message });
  }
};

module.exports = { listarClientes, cadastrarCliente };
