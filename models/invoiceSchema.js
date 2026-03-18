const mongoose = require("mongoose");

const invoiceSchema = new mongoose.Schema({
  customerId: String,
  customerName: String,
  invoiceNumber: String,
  items: Array,
  totalAmount: Number,
  pdfPath: String,
  createdAt: { type: Date, default: Date.now }
});

module.exports = invoiceSchema;
