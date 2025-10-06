const prisma = require('../prisma.js');

// Lista todos os produtos
const listarProdutos = async (req, res) => {
  try {
    const produtos = await prisma.produto.findMany({
      orderBy: { id: 'asc' }
    });
    res.status(200).json(produtos);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Cadastra um novo produto
const cadastrarProduto = async (req, res) => {
  const { nome, preco } = req.body;

  if (!nome || !preco) {
    return res.status(400).json({ error: 'Nome e preço são obrigatórios.' });
  }

  try {
    const novoProduto = await prisma.produto.create({
      data: {
        nome,
        preco: parseFloat(preco)
      }
    });
    res.status(201).json(novoProduto);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

module.exports = { listarProdutos, cadastrarProduto };
