// Modelo de dados para a home (não usado no controller atual, mas define schema)
const mongoose = require('mongoose');

const HomeSchema = new mongoose.Schema({
  titulo: { type: String, required: true },
  descricao: String
});

// Model Mongoose para CRUD no MongoDB (poderia ser usado para salvar posts da home)
const HomeModel = mongoose.model('Home', HomeSchema);

// Classe Home vazia (esqueleto para lógica futura, atualmente só exporta a classe)
class Home {
  // Aqui você poderia colocar métodos estáticos ou de instância, como Home.create(), Home.findAll()...
}

module.exports = Home;
