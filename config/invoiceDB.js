const mongoose = require("mongoose");

const invoiceDB = mongoose.createConnection(process.env.INVOICE_DB_URI);

invoiceDB.on("connected", () => {
  console.log("Invoice DB connected");
});

module.exports = invoiceDB;
