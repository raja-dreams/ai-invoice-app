const invoiceDB = require("../config/invoiceDB");
const invoiceSchema = require("../models/invoiceSchema");

function getInvoiceModel() {
  const now = new Date();
  const year = now.getFullYear();
  const month = String(now.getMonth() + 1).padStart(2, "0");

  const collectionName = `invoices_${year}_${month}`;

  return invoiceDB.model(collectionName, invoiceSchema, collectionName);
}

module.exports = getInvoiceModel;
