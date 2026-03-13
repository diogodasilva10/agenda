// Carrega variáveis de ambiente do arquivo .env (por exemplo, CONNECTIONSTRING)
require('dotenv').config();

// Configura Express
const express = require('express');
const app = express();

// Conexão com o banco MongoDB via Mongoose
const mongoose = require('mongoose');
mongoose.connect(process.env.CONNECTIONSTRING,
  {
    useNewUrlParser: true,
    useUnifiedTopology: true,
    useFindAndModify: false
  })
  .then(() => {
    // Quando conectado ao MongoDB, emite evento para iniciar server
    app.emit('pronto');
  })
  .catch(e => console.log(e));

// Middlewares de sessão, armazenamento em Mongo, e mensagens flash
const session = require('express-session');
const MongoStore = require('connect-mongo');
const flash = require('connect-flash');

// Rotas definidas em routes.js
const routes = require('./routes');
// Path para montar diretórios estáticos e views
const path = require('path');

// Proteção CSRF
const csrf = require('csurf');
// Middlewares globais do projeto
const { middlewareGlobal, checkCsrfError, csrfMiddleware } = require('./src/middlewares/middleware');

// Se quiser usar helmet no futuro (ajuda com segurança HTTP headers)
// const helmet = require('helmet');
// app.use(helmet());

// Permite ler dados de formulários enviados por POST (x-www-form-urlencoded)
app.use(express.urlencoded({ extended: true }));
// Permite ler JSON (caso use APIs que enviam JSON)
app.use(express.json());
// Define pasta pública para arquivos estáticos (CSS, JS client-side, imagens)
app.use(express.static(path.resolve(__dirname, 'public')));

// Configuração de sessão (cookies + armazenamento em MongoDB)
const sessionOptions = session({
  secret: 'akasdfj0út23453456+54qt23qv  qwf qwer qwer qewr asdasdasda a6()',
  store: MongoStore.create({ mongoUrl: process.env.CONNECTIONSTRING }),
  resave: false, // não salva sessão se não mudou
  saveUninitialized: false, // não salva sessão vazia
  cookie: {
    maxAge: 1000 * 60 * 60 * 24 * 7, // 7 dias
    httpOnly: true // cookie não acessível via JS no browser
  }
});
app.use(sessionOptions);

// Mensagens flash para mostrar erros/sucessos entre redirects
app.use(flash());

// Configuração do motor EJS e diretório de views
app.set('views', path.resolve(__dirname, 'src', 'views'));
app.set('view engine', 'ejs');

// Ativa proteção CSRF para todas as rotas (necessário token em forms)
app.use(csrf());

// Middlewares próprios aplicados em todas as rotas
app.use(middlewareGlobal);
app.use(checkCsrfError);
app.use(csrfMiddleware);

// Usa as rotas definidas em routes.js
app.use(routes);

// Inicia servidor apenas quando conexão com Mongo estiver pronta
app.on('pronto', () => {
  app.listen(3000, () => {
    console.log('Acessar http://localhost:3000');
    console.log('Servidor executando na porta 3000');
  });
});
