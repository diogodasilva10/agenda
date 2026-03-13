const express = require('express');
const route = express.Router();

// Controllers responsáveis por cada funcionalidade do sistema
const homeController = require('./src/controllers/homeController');
const loginController = require('./src/controllers/loginController');
const contatoController = require('./src/controllers/contatoController');

// Middleware para proteger rotas que exigem usuário logado
const { loginRequired } = require('./src/middlewares/middleware');

// Rota da home (página inicial pública)
// GET / => chama homeController.index e renderiza a página inicial
route.get('/', homeController.index);

// Rotas de login (autenticação)
// GET /login/index: exibe formulário de login/registro
route.get('/login/index', loginController.index);
// POST /login/register: registra um novo usuário, salvando no banco
route.post('/login/register', loginController.register);
// POST /login/login: autentica usuário e cria sessão
route.post('/login/login', loginController.login);
// GET /login/logout: encerra sessão e redireciona para login
route.get('/login/logout', loginController.logout);

// Rotas de contato (apenas para usuários autenticados)
// GET /contato/index: lista contatos do usuário logado
route.get('/contato/index', loginRequired, contatoController.index);
// POST /contato/register: cria novo contato para o usuário logado
route.post('/contato/register', loginRequired, contatoController.register);
// GET /contato/index/:id: abre página de edição para contato existente
route.get('/contato/index/:id', loginRequired, contatoController.editIndex);
// POST /contato/edit/:id: atualiza contato existente com novos dados
route.post('/contato/edit/:id', loginRequired, contatoController.edit);
// GET /contato/delete/:id: remove contato do usuário logado
route.get('/contato/delete/:id', loginRequired, contatoController.delete);

module.exports = route;