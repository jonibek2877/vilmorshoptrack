const mongoose = require('mongoose');

const ClientSchema = new mongoose.Schema({
  client_id: { type: Number, required: true, unique: true },
  name: String,
  phone: String
});

module.exports = mongoose.model('Client', ClientSchema);