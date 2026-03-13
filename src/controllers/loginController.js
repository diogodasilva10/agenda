const Login = require('../models/LoginModel');

// Exibe login ou, se já logado, página de usuário logado
exports.index = (req, res) => {
  if(req.session.user) return res.render('login-logado');
  return res.render('login');
};

// Registra novo usuário
exports.register = async function(req, res) {
  try {
    const login = new Login(req.body);
    await login.register();

    if(login.errors.length > 0) {
      req.flash('errors', login.errors);
      req.session.save(function() {
        return res.redirect('back');
      });
      return;
    }

    req.flash('success', 'Seu usuário foi criado com sucesso.');
    req.session.save(function() {
      return res.redirect('back');
    });
  } catch(e) {
    console.log(e);
    return res.render('404');
  }
};

// Autentica usuário existente
exports.login = async function(req, res) {
  try {
    const login = new Login(req.body);
    await login.login();

    if(login.errors.length > 0) {
      req.flash('errors', login.errors);
      req.session.save(function() {
        return res.redirect('back');
      });
      return;
    }

    req.flash('success', 'Você entrou no sistema.');
    req.session.user = login.user; // salva usuário na sessão
    req.session.save(function() {
      return res.redirect('back');
    });
  } catch(e) {
    console.log(e);
    return res.render('404');
  }
};

// Encerra sessão e redireciona para home
exports.logout = function(req, res) {
  req.session.destroy();
  res.redirect('/');
};

