const { db } = require('../db');

function listUsers(req, res) {
  db.all('SELECT * FROM usuarios', (err, rows) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json(rows);
  });
}

function createUser(req, res) {
  const { nombre, correo, contrasena, rol, estado, avatar } = req.body;
  const stmt = db.prepare('INSERT INTO usuarios (nombre, correo, contrasena, rol, estado, ultimoAcceso, avatar) VALUES (?, ?, ?, ?, ?, ?, ?)');
  stmt.run(nombre, correo, contrasena || '', rol || 'Vendedor', estado || 'Activo', '-', avatar || '', function (err) {
    if (err) return res.status(500).json({ error: err.message });
    db.get('SELECT * FROM usuarios WHERE id = ?', [this.lastID], (e, row) => {
      if (e) return res.status(500).json({ error: e.message });
      res.status(201).json(row);
    });
  });
}

function toggleEstado(req, res) {
  const id = req.params.id;
  db.get('SELECT estado FROM usuarios WHERE id = ?', [id], (err, row) => {
    if (err) return res.status(500).json({ error: err.message });
    if (!row) return res.status(404).json({ error: 'Usuario no encontrado' });
    const nuevo = row.estado === 'Activo' ? 'Inactivo' : 'Activo';
    db.run('UPDATE usuarios SET estado = ? WHERE id = ?', [nuevo, id], function (e) {
      if (e) return res.status(500).json({ error: e.message });
      res.json({ id: Number(id), estado: nuevo });
    });
  });
}

module.exports = { listUsers, createUser, toggleEstado };
