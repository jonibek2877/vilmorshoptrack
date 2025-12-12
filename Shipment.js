const mongoose = require('mongoose');

const ShipmentSchema = new mongoose.Schema({
  tracking: { type: String, required: true },
  client_id: { type: Number, required: true },
  item: { type: String, required: true },
  status: { type: String, default: "Yo'lda" },
  note: String,
  createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Shipment', ShipmentSchema);