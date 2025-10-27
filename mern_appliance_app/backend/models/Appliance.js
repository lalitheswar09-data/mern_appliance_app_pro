const mongoose = require('mongoose');
const ApplianceSchema = new mongoose.Schema({
  type: { type: String, required: true },
  serial: { type: String, required: true, unique: true },
  make: { type: String, required: true },
  warranty_start: { type: Date },
  warranty_end: { type: Date },
  purchase_showroom: { type: String },
  city: { type: String },
  cost: { type: Number },
  shipping_cost: { type: Number },
  purchase_date: { type: Date }
}, { timestamps: true });
module.exports = mongoose.model('Appliance', ApplianceSchema);