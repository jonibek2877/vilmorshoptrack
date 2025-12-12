const express = require('express');
const mongoose = require('mongoose');
const Shipment = require('./models/Shipment');
const Client = require('./models/Client');
const app = express();

app.use(express.json());
app.use(express.static('public'));

mongoose.connect(process.env.MONGO_URI)
  .then(()=> console.log("MongoDB ulandi"))
  .catch(e=> console.log("Xato:", e));

app.post('/api/shipments', async (req, res) => {
  try {
    const s = await Shipment.create(req.body);
    res.status(201).json(s);
  } catch (e) {
    res.status(400).json({ error: e.message });
  }
});

app.get('/api/shipments/:id', async (req, res) => {
  const id = Number(req.params.id);
  const list = await Shipment.find({ client_id: id }).sort({ createdAt: -1 });
  res.json(list);
});

app.listen(process.env.PORT || 8080, ()=>{
  console.log("Server ishlayapti...");
});