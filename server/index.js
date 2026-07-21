const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');
const { init } = require('./db');

const app = express();
const PORT = process.env.PORT || 4000;

init();

app.use(cors());
app.use(bodyParser.json());

app.get('/api/health', (req, res) => res.json({ ok: true }));
app.use('/api/usuarios', require('./routes/userRoutes'));
app.use('/api/productos', require('./routes/productRoutes'));
app.use('/api/auth', require('./routes/authRoutes'));

app.get('/api/categorias', (req, res) => {
  const { db } = require('./db');
  db.all('SELECT valor, etiqueta FROM categorias', (err, rows) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json(rows.map(r => ({ valor: r.valor, etiqueta: r.etiqueta })));
  });
});

app.get('/api/dashboard', (req, res) => {
  // simple aggregated data from db counts
  const { db } = require('./db');
  db.serialize(() => {
    db.get('SELECT COUNT(*) as totalClientes FROM usuarios', (e, uRow) => {
      db.get('SELECT COUNT(*) as productos FROM productos', (pe, pRow) => {
        res.json({
          totalClientes: uRow.totalClientes || 0,
          campanasActivas: 14,
          casosAbiertos: 37,
          ventasMes: 284500,
          crecimientoClientes: 8.2,
          crecimientoCampanas: -2.1,
          crecimientoCasos: 12.5,
          crecimientoVentas: 15.3,
          actividadReciente: [
            { id: 1, tipo: 'cliente', descripcion: 'Nuevo cliente registrado', hora: 'Hace 10 min', icono: '👤' },
            { id: 2, tipo: 'campana', descripcion: 'Campaña lanzada', hora: 'Hace 45 min', icono: '📣' }
          ],
          usuarioSesion: { nombre: 'Ana García', correo: 'ana.garcia@empresa.com', rol: 'Administrador', avatar: 'AG' }
        });
      });
    });
  });
});

app.get('/api/roles', (req, res) => {
  res.json([
    { valor: 'administrador', etiqueta: 'Administrador' },
    { valor: 'vendedor', etiqueta: 'Vendedor' },
    { valor: 'marketing', etiqueta: 'Marketing' },
    { valor: 'soporte', etiqueta: 'Soporte' },
  ]);
});

app.listen(PORT, () => console.log(`API server running on http://localhost:${PORT}`));
