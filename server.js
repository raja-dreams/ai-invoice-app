require("dotenv").config();
const express = require("express");
const OpenAI = require("openai");

const connectDB = require("./config/db");
const Customer = require("./models/Customer");
const getInvoiceModel = require("./utils/getInvoiceModel");
const generatePDF = require("./utils/pdfGenerator");

const app = express();
app.use(express.json());

connectDB();

const client = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });

// Add Customer
app.post("/customers", async (req, res) => {
  try {
    const customer = await Customer.create(req.body);
    res.json(customer);
  } catch (err) {
    res.status(500).send(err.message);
  }
});

// Generate Invoice using AI
app.post("/generate-invoice", async (req, res) => {
  try {
    const { prompt } = req.body;

    const aiResponse = await client.chat.completions.create({
      model: "gpt-4o-mini",
      messages: [
        { role: "system", content: "Return invoice JSON only." },
        { role: "user", content: prompt }
      ]
    });

    const invoiceData = JSON.parse(aiResponse.choices[0].message.content);

    const customer = await Customer.findOne({
      name: invoiceData.customer_name
    });

    if (!customer) {
      return res.status(404).send("Customer not found");
    }

    const finalInvoice = {
      customerId: customer.customerId,
      customerName: customer.name,
      items: invoiceData.items,
      totalAmount: invoiceData.total_amount,
      invoiceNumber: "INV-" + Date.now()
    };

    const pdfPath = generatePDF(finalInvoice);

    const InvoiceModel = getInvoiceModel();

    const saved = await InvoiceModel.create({
      ...finalInvoice,
      pdfPath
    });

    res.json(saved);

  } catch (err) {
    console.error(err);
    res.status(500).send("Error");
  }
});

app.listen(3000, () => console.log("Server running on port 3000"));
