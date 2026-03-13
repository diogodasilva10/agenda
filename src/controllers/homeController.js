const Contato = require('../models/ContatoModel');

// Página inicial da aplicação: busca todos os contatos e renderiza a view index.ejs
exports.index = async(req, res) => {
  const contatos = await Contato.buscaContatos();
  res.render('index', { contatos });
};

