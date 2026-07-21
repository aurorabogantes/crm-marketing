const path = require('path');
const sqlite3 = require('sqlite3').verbose();

const DB_PATH = path.join(__dirname, 'crm.db');

const db = new sqlite3.Database(DB_PATH);

function init() {
  db.serialize(() => {
    db.run(`CREATE TABLE IF NOT EXISTS usuarios (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      nombre TEXT,
      correo TEXT UNIQUE,
      contrasena TEXT,
      rol TEXT,
      estado TEXT,
      ultimoAcceso TEXT,
      avatar TEXT
    )`);

    db.run(`CREATE TABLE IF NOT EXISTS productos (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      nombre TEXT,
      codigo TEXT,
      categoria TEXT,
      precio REAL,
      stock INTEGER,
      estado TEXT
    )`);

    db.run(`CREATE TABLE IF NOT EXISTS categorias (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      valor TEXT,
      etiqueta TEXT
    )`);

    // seed minimal data if empty
    db.get('SELECT COUNT(*) as c FROM usuarios', (err, row) => {
      if (!err && row.c === 0) {
        const stmt = db.prepare('INSERT INTO usuarios (nombre, correo, contrasena, rol, estado, ultimoAcceso, avatar) VALUES (?, ?, ?, ?, ?, ?, ?)');
        const users = [
          ['Ana García','ana.garcia@empresa.com','Admin@2026','Administrador','Activo','2026-06-16','AG'],
          ['Carlos Mendoza','carlos.mendoza@empresa.com','Venta$123','Vendedor','Activo','2026-06-15','CM'],
          ['Laura Ríos','laura.rios@empresa.com','Mkt#2026!','Marketing','Inactivo','2026-06-10','LR']
        ];
        users.forEach(u => stmt.run(...u));
        stmt.finalize();
      }
    });

    db.get('SELECT COUNT(*) as c FROM productos', (err, row) => {
      if (!err && row.c === 0) {
        const stmt = db.prepare('INSERT INTO productos (nombre, codigo, categoria, precio, stock, estado) VALUES (?, ?, ?, ?, ?, ?)');
        const prods = [
          ['Plan Básico CRM','PRD-001','Software',29.99,999,'Activo'],
          ['Plan Profesional CRM','PRD-002','Software',79.99,999,'Activo'],
          ['Consultoría Premium','SRV-001','Servicio',350.0,10,'Activo']
        ];
        prods.forEach(p => stmt.run(...p));
        stmt.finalize();
      }
    });

    db.get('SELECT COUNT(*) as c FROM categorias', (err, row) => {
      if (!err && row.c === 0) {
        const stmt = db.prepare('INSERT INTO categorias (valor, etiqueta) VALUES (?, ?)');
        const cats = [
          ['software','Software'],
          ['servicio','Servicio'],
          ['soporte','Soporte'],
          ['hardware','Hardware']
        ];
        cats.forEach(c => stmt.run(...c));
        stmt.finalize();
      }
    });
  });
}

module.exports = { db, init };
