// Modelo de dados de contato e lógica de validação
const mongoose = require('mongoose');
const validator = require('validator');

// Schema do Mongoose para contatos
const ContatoSchema = new mongoose.Schema({
  nome: { type: String, required: true },
  sobrenome: { type: String, required: false, default: '' },
  email: { type: String, required: false, default: '' },
  telefone: { type: String, required: false, default: '' },
  criadoEm: { type: Date, default: Date.now },
});

// Model do Mongoose usado para CRUD no MongoDB
const ContatoModel = mongoose.model('Contato', ContatoSchema);

// Função construtora para o modelo de contato (encapsula dados e erros)
function Contato(body) {
  this.body = body;
  this.errors = [];
  this.contato = null;
}

// Método para registrar um novo contato
Contato.prototype.register = async function() {
  this.valida();
  if(this.errors.length > 0) return;
  this.contato = await ContatoModel.create(this.body);
};

// Validação dos dados antes de salvar/editar
Contato.prototype.valida = function() {
  this.cleanUp();

  // Se email tiver valor, deve ser válido
  if(this.body.email && !validator.isEmail(this.body.email)) this.errors.push('E-mail inválido');
  // Nome é obrigatório
  if(!this.body.nome) this.errors.push('Nome é um campo obrigatório.');
  // Precisa ter pelo menos email ou telefone
  if(!this.body.email && !this.body.telefone) {
    this.errors.push('Pelo menos um contato precisa ser enviado: e-mail ou telefone.');
  }
};

// Garante que body só terá strings e campos esperados
Contato.prototype.cleanUp = function() {
  for(const key in this.body) {
    if(typeof this.body[key] !== 'string') {
      this.body[key] = '';
    }
  }

  this.body = {
    nome: this.body.nome,
    sobrenome: this.body.sobrenome,
    email: this.body.email,
    telefone: this.body.telefone,
  };
};

// Edita um contato existente por id
Contato.prototype.edit = async function(id) {
  if(typeof id !== 'string') return;
  this.valida();
  if(this.errors.length > 0) return;
  this.contato = await ContatoModel.findByIdAndUpdate(id, this.body, { new: true });
};

// Métodos estáticos para recuperar/excluir dados sem instanciar
Contato.buscaPorId = async function(id) {
  if(typeof id !== 'string') return;
  const contato = await ContatoModel.findById(id);
  return contato;
};

Contato.buscaContatos = async function() {
  const contatos = await ContatoModel.find()
    .sort({ criadoEm: -1 }); // ordena do mais novo para o mais velho
  return contatos;
};

Contato.delete = async function(id) {
  if(typeof id !== 'string') return;
  const contato = await ContatoModel.findOneAndDelete({_id: id});
  return contato;
};

module.exports = Contato;
