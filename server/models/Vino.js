const mongoose = require('mongoose')

const vinoSchema = new mongoose.Schema({
  id: { type: String, unique: true },
  naziv: String,
  vrsta: String,
  vrstaNaziv: String,
  sorta: String,
  sortaNaziv: String,
  vinarija: String,
  berba: Number,
  cijena: String,
  opis: String
})

module.exports = mongoose.model('Vino', vinoSchema, 'vina')
