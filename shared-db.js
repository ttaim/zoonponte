// يمكن وضع هذه الدوال في ملف منفصل للاستيراد
class DBManager {
  static async init() {
    this.SQL = await initSqlJs({
      locateFile: file => `https://cdnjs.cloudflare.com/ajax/libs/sql.js/1.8.0/${file}`
    });
    this.loadFromLocal();
  }

  static loadFromLocal() {
    const dbData = localStorage.getItem('productsDB');
    this.db = dbData ? 
      new this.SQL.Database(new Uint8Array(JSON.parse(dbData))) :
      this.createNewDB();
  }

  static createNewDB() {
    const db = new this.SQL.Database();
    db.run(`
      CREATE TABLE products (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        name TEXT NOT NULL,
        price REAL NOT NULL,
        image TEXT,
        info TEXT,
        availability TEXT DEFAULT 'متوفر'
      )
    `);
    return db;
  }

  static saveToLocal() {
    const data = this.db.export();
    localStorage.setItem('productsDB', JSON.stringify(Array.from(data)));
    localStorage.setItem('dbUpdated', Date.now());
  }
}