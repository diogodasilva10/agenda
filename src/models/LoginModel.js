// Modelo e lógica de login (registro/autenticação)
const mongoose = require('mongoose');
const validator = require('validator');
const bcryptjs = require('bcryptjs');

// Schema de login: email e senha obrigatórios
const LoginSchema = new mongoose.Schema({
  email: { type: String, required: true },
  password: { type: String, required: true }
});

// Model do Mongoose para manipular usuários no banco
const LoginModel = mongoose.model('Login', LoginSchema);

class Login {
  constructor(body) {
    this.body = body;
    this.errors = [];
    this.user = null;
  }

  // Método de login (autenticação)
  async login() {
    this.valida();
    if(this.errors.length > 0) return;

    // Busca usuário por email
    this.user = await LoginModel.findOne({ email: this.body.email });

    if(!this.user) {
      this.errors.push('Usuário não existe.');
      return;
    }

    // Compara senha em texto com hash armazenado
    if(!bcryptjs.compareSync(this.body.password, this.user.password)) {
      this.errors.push('Senha inválida');
      this.user = null;
      return;
    }
  }

  // Método de registro de usuário
  async register() {
    this.valida();
    if(this.errors.length > 0) return;

    // Verifica se email já existe
    await this.userExists();
    if(this.errors.length > 0) return;

    // Gera hash da senha e salva no DB
    const salt = bcryptjs.genSaltSync();
    this.body.password = bcryptjs.hashSync(this.body.password, salt);
    this.user = await LoginModel.create(this.body);
  }

  // Verifica se usuário já foi registrado
  async userExists() {
    this.user = await LoginModel.findOne({ email: this.body.email });
    if(this.user) this.errors.push('Usuário já existe.');
  }

  // Valida email e senha
  valida() {
    this.cleanUp();

    if(!validator.isEmail(this.body.email)) this.errors.push('E-mail inválido');

    if(this.body.password.length < 3 || this.body.password.length > 50) {
      this.errors.push('A senha precisa ter entre 3 e 50 caracteres.');
    }
  }

  // Normaliza o corpo e garante campos strings
  cleanUp() {
    for(const key in this.body) {
      if(typeof this.body[key] !== 'string') {
        this.body[key] = '';
      }
    }

    this.body = {
      email: this.body.email,
      password: this.body.password
    };
  }
}

module.exports = Login;
