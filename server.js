// server.js
const express = require('express');
const path = require('path');

const app = express();
const PORT = 3000;

// In-memory product data
const products = [
  { id: 1, name: 'Laptop Pro 14"', category: 'Electronics', price: 95000, inStock: true },
  { id: 2, name: 'Office Chair', category: 'Furniture', price: 8500, inStock: false },
  { id: 3, name: 'Wireless Mouse', category: 'Accessories', price: 799, inStock: true },
  { id: 4, name: 'Bluetooth Headphones', category: 'Electronics', price: 4999, inStock: true },
  { id: 5, name: 'Coffee Table', category: 'Furniture', price: 5999, inStock: false },
  // (Add more if you want)
];

// Middleware: serve static files from public/
app.use(express.static(path.join(__dirname, 'public')));

// GET /products - return all products
app.get('/products', (req, res) => {
  res.json(products);
});

// GET /products/categories - return unique categories
app.get('/products/categories', (req, res) => {
  const categories = [...new Set(products.map(p => p.category))];
  res.json({ categories });
});

// GET /products/instock - return only items with inStock true
app.get('/products/instock', (req, res) => {
  const instock = products.filter(p => p.inStock === true);
  res.json(instock);
});

// Start server
app.listen(PORT, () => {
  console.log(`Server started on http://localhost:${PORT}`);
});
