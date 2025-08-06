const express = require('express');
const sqlite3 = require('better-sqlite3');
const path = require('path');
const cors = require('cors');

const app = express();
app.use(cors());
app.use(express.json());
app.use(express.static('static'));

// إنشاء مجلد static إذا لم يكن موجوداً
const fs = require('fs');
if (!fs.existsSync('static')) {
  fs.mkdirSync('static');
}

// تهيئة قاعدة البيانات
const db = sqlite3('products.db');

db.prepare(`
  CREATE TABLE IF NOT EXISTS products (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT NOT NULL,
    name_en TEXT,
    price REAL NOT NULL,
    image TEXT,
    info TEXT,
    info_en TEXT,
    availability TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
  )
`).run();

// Routes للصفحات الرئيسية
app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'index.html'));
});

app.get('/admin', (req, res) => {
  res.sendFile(path.join(__dirname, 'admin.html'));
});

// API endpoints
app.get('/api/products', (req, res) => {
  const products = db.prepare('SELECT * FROM products').all();
  res.json(products);
});

app.post('/api/products', (req, res) => {
  const { name, name_en, price, image, info, info_en, availability } = req.body;
  const stmt = db.prepare(`
    INSERT INTO products (name, name_en, price, image, info, info_en, availability)
    VALUES (?, ?, ?, ?, ?, ?, ?)
  `);
  stmt.run(name, name_en || '', price, image || '', info, info_en || '', availability || 'متوفر');
  res.json({ success: true });
});

app.put('/api/products/:id', (req, res) => {
  const { id } = req.params;
  const { name, name_en, price, image, info, info_en, availability } = req.body;
  const stmt = db.prepare(`
    UPDATE products 
    SET name = ?, name_en = ?, price = ?, image = ?, info = ?, info_en = ?, availability = ?
    WHERE id = ?
  `);
  stmt.run(name, name_en || '', price, image || '', info, info_en || '', availability || 'متوفر', id);
  res.json({ success: true });
});

app.delete('/api/products/:id', (req, res) => {
  const { id } = req.params;
  db.prepare('DELETE FROM products WHERE id = ?').run(id);
  res.json({ success: true });
});

// تشغيل الخادم
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});