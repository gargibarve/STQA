const express = require("express");
const cors = require("cors");
const fs = require("fs");
const path = require("path");

const app = express();
const PORT = 5000;

app.use(cors());
app.use(express.json());

// Load products
const productsFile = path.join(__dirname, "data", "products.json");

app.get("/api/products", (req, res) => {
  fs.readFile(productsFile, "utf8", (err, data) => {
    if (err) return res.status(500).json({ error: "Error loading products" });
    const products = JSON.parse(data);
    res.json(products);
  });
});

// Fetch a single product
app.get("/api/products/:id", (req, res) => {
  const productId = parseInt(req.params.id);
  fs.readFile(productsFile, "utf8", (err, data) => {
    if (err) return res.status(500).json({ error: "Error loading product" });
    const products = JSON.parse(data);
    const product = products.find(p => p.id === productId);
    product ? res.json(product) : res.status(404).json({ message: "Product not found" });
  });
});

app.listen(PORT, () => console.log(`✅ Server running on http://localhost:${PORT}`));
