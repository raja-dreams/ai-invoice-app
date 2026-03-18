const PDFDocument = require("pdfkit");
const fs = require("fs");
const path = require("path");

function generatePDF(invoice) {
  const fileName = `invoice_${Date.now()}.pdf`;
  const filePath = path.join(__dirname, "../invoices", fileName);

  const doc = new PDFDocument();
  doc.pipe(fs.createWriteStream(filePath));

  doc.text(`Invoice for ${invoice.customerName}`);
  doc.text(`Invoice No: ${invoice.invoiceNumber}`);
  doc.text(`Total: ${invoice.totalAmount}`);

  invoice.items.forEach(item => {
    doc.text(`${item.name} - ${item.quantity} x ${item.price}`);
  });

  doc.end();

  return filePath;
}

module.exports = generatePDF;
