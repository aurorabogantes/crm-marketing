const { db } = require('../db');

function listProducts(req, res) {
  db.all('SELECT * FROM productos', (err, rows) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json(rows);
  });
}

function createProduct(req, res) {
  const { nombre, codigo, categoria, precio, stock, estado } = req.body;
  const stmt = db.prepare('INSERT INTO productos (nombre, codigo, categoria, precio, stock, estado) VALUES (?, ?, ?, ?, ?, ?)');
  stmt.run(nombre, codigo, categoria, precio || 0, stock || 0, estado || 'Activo', function (err) {
    if (err) return res.status(500).json({ error: err.message });
    db.get('SELECT * FROM productos WHERE id = ?', [this.lastID], (e, row) => {
      if (e) return res.status(500).json({ error: e.message });
      res.status(201).json(row);
    });
  });
}

function updateProduct(req, res) {
  const id = req.params.id;
  const { nombre, codigo, categoria, precio, stock, estado } = req.body;
  db.run(
    'UPDATE productos SET nombre = ?, codigo = ?, categoria = ?, precio = ?, stock = ?, estado = ? WHERE id = ?',
    [nombre, codigo, categoria, precio, stock, estado, id],
    function (err) {
      if (err) return res.status(500).json({ error: err.message });
      db.get('SELECT * FROM productos WHERE id = ?', [id], (e, row) => {
        if (e) return res.status(500).json({ error: e.message });
        res.json(row);
      });
    }
  );
}

function deleteProduct(req, res) {
  const id = req.params.id;
  db.run('DELETE FROM productos WHERE id = ?', [id], function (err) {
    if (err) return res.status(500).json({ error: err.message });
    res.json({ id: Number(id), deleted: this.changes > 0 });
  });
}

module.exports = { listProducts, createProduct, updateProduct, deleteProduct };
