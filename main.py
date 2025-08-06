# server.py
import sqlite3
from flask import Flask, request, jsonify
from flask_cors import CORS

app = Flask(__name__)
CORS(app)  # للسماح بالاتصال من JavaScript

# إنشاء قاعدة البيانات
def init_db():
    conn = sqlite3.connect("store.db")
    c = conn.cursor()
    c.execute("""
        CREATE TABLE IF NOT EXISTS products (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            name TEXT NOT NULL,
            price REAL NOT NULL
        )
    """)
    conn.commit()
    conn.close()

init_db()

@app.route("/add", methods=["POST"])
def add_product():
    data = request.get_json()
    name = data.get("name")
    price = data.get("price")
    
    conn = sqlite3.connect("store.db")
    c = conn.cursor()
    c.execute("INSERT INTO products (name, price) VALUES (?, ?)", (name, price))
    conn.commit()
    conn.close()
    return jsonify({"message": "تمت الإضافة بنجاح"})

@app.route("/products", methods=["GET"])
def get_products():
    conn = sqlite3.connect("store.db")
    c = conn.cursor()
    c.execute("SELECT * FROM products")
    products = c.fetchall()
    conn.close()
    return jsonify(products)

if __name__ == "__main__":
    app.run(debug=True)
