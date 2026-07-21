const express = require('express');
const router = express.Router();
const { db } = require('../db');

router.post('/login', (req, res) => {
  const { correo, contrasena } = req.body;
  db.get('SELECT * FROM usuarios WHERE correo = ? AND contrasena = ?', [correo, contrasena], (err, row) => {
    if (err) return res.status(500).json({ error: err.message });
    if (!row) return res.status(401).json({ error: 'Credenciales inválidas' });
    if (row.estado === 'Inactivo') return res.status(403).json({ error: 'Usuario inactivo' });
    // avoid sending password back
    const { contrasena: _pw, ...safe } = row;
    res.json(safe);
  });
});

module.exports = router;
