// Middleware global executado em todas as requisições
// - res.locals passa dados para as views EJS
exports.middlewareGlobal = (req, res, next) => {
  res.locals.errors = req.flash('errors'); // mensagens de erro
  res.locals.success = req.flash('success'); // mensagens de sucesso
  res.locals.user = req.session.user; // dados do usuário logado
  next();
};

// Middleware exemplo que não faz nada, mas está disponível
exports.outroMiddleware = (req, res, next) => {
  next();
};

// Middleware de tratamento de erros CSRF
exports.checkCsrfError = (err, req, res, next) => {
  if(err) {
    // Se token CSRF inválido, renderiza página 404 ou erro
    return res.render('404');
  }
  next();
};

// Middleware que adiciona token CSRF em variáveis de view para forms
exports.csrfMiddleware = (req, res, next) => {
  res.locals.csrfToken = req.csrfToken();
  next();
};

// Middleware de proteção de rota: só permite acesso se houver sessão de usuário
exports.loginRequired = (req, res, next) => {
  if(!req.session.user) {
    req.flash('errors', 'Você precisa fazer login.');
    req.session.save(() => res.redirect('/'));
    return;
  }
  next();
};