const prisma = require('../prisma.js');

// Lista todos os pedidos com detalhes do cliente e dos produtos
const listarPedidos = async (req, res) => {
  try {
    const pedidos = await prisma.pedido.findMany({
      orderBy: { id: 'asc' },
      include: {
        cliente: true,
        pedidoProdutos: {
          include: {
            produto: true,
          },
        },
      },
    });

    const pedidosFormatados = pedidos.map(p => ({
      id: p.id,
      status: p.status,
      data: p.data,
      cliente: p.cliente,
      produtos: p.pedidoProdutos.map(pp => ({
        id: pp.produto.id,
        nome: pp.produto.nome,
        preco: pp.produto.preco,
        quantidade: pp.quantidade,
      })),
    }));

    res.status(200).json(pedidosFormatados);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Cria um novo pedido
const criarPedido = async (req, res) => {
  const { cliente_id, produtos } = req.body;

  if (!cliente_id || !produtos || produtos.length === 0) {
    return res.status(400).json({ error: 'ID do cliente e lista de produtos são obrigatórios.' });
  }

  try {
    const novoPedido = await prisma.pedido.create({
      data: {
        cliente: {
          connect: { id: cliente_id },
        },
        pedidoProdutos: {
          create: produtos.map(produto => ({
            quantidade: produto.quantidade,
            produto: {
              connect: { id: produto.produto_id },
            },
          })),
        },
      },
      include: {
        pedidoProdutos: true,
      },
    });

    res.status(201).json({ message: 'Pedido criado com sucesso!', pedido_id: novoPedido.id });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

module.exports = { listarPedidos, criarPedido };
