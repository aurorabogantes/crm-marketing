import { useState, useEffect } from 'react';
import { estadisticasDashboard, actividadReciente, usuarioSesion } from '../data/mockData';
import './Dashboard.css';

const menuItems = [
  { id: 'dashboard', icono: '📊', etiqueta: 'Dashboard' },
  { id: 'clientes', icono: '👥', etiqueta: 'Clientes' },
  { id: 'campanas', icono: '📣', etiqueta: 'Campañas' },
  { id: 'promociones', icono: '🎯', etiqueta: 'Promociones' },
  { id: 'casos', icono: '📁', etiqueta: 'Casos' },
  { id: 'mantenimiento', icono: '⚙️', etiqueta: 'Mantenimiento' },
  { id: 'mantenimiento-producto', icono: '📦', etiqueta: 'Productos' },
];

const tarjetas = [
  {
    titulo: 'Total Clientes',
    valor: (e) => e.totalClientes.toLocaleString(),
    crecimiento: (e) => e.crecimientoClientes,
    icono: '👥',
    color: 'purple',
  },
  {
    titulo: 'Campañas Activas',
    valor: (e) => e.campanasActivas,
    crecimiento: (e) => e.crecimientoCampanas,
    icono: '📣',
    color: 'blue',
  },
  {
    titulo: 'Casos Abiertos',
    valor: (e) => e.casosAbiertos,
    crecimiento: (e) => e.crecimientoCasos,
    icono: '📁',
    color: 'orange',
  },
  {
    titulo: 'Ventas del Mes',
    valor: (e) => `$${e.ventasMes.toLocaleString()}`,
    crecimiento: (e) => e.crecimientoVentas,
    icono: '💰',
    color: 'green',
  },
];

export default function Dashboard({ onNavegar }) {
  const [seccionActiva, setSeccionActiva] = useState('dashboard');
  const [menuColapsado, setMenuColapsado] = useState(false);
  const [tasasCambio, setTasasCambio] = useState({});
  const [listaMonedas, setListaMonedas] = useState([]);
  const [monedaSeleccionada, setMonedaSeleccionada] = useState('USD');
  const [cargandoTasas, setCargandoTasas] = useState(true);
  const stats = estadisticasDashboard;

  const UNIRATE_KEY = 'XL89LFgeWPhfIwgPt0z3KEeZjile4bIebTJajctKWSyJ5UifiP0SZcOrNNJl7JpG';

  useEffect(() => {
    Promise.all([
      fetch(`https://api.unirateapi.com/api/currencies?api_key=${UNIRATE_KEY}`)
        .then((r) => { if (!r.ok) throw new Error(); return r.json(); }),
      fetch(`https://api.unirateapi.com/api/rates?api_key=${UNIRATE_KEY}&from=USD`)
        .then((r) => { if (!r.ok) throw new Error(); return r.json(); }),
    ])
      .then(([cData, rData]) => {
        setListaMonedas(cData.currencies || []);
        setTasasCambio(rData.rates || {});
        setCargandoTasas(false);
      })
      .catch(() => setCargandoTasas(false));
  }, []);

  const ventasConvertidas = () => {
    const base = stats.ventasMes;
    if (monedaSeleccionada === 'USD') return `$${base.toLocaleString('es-AR')} USD`;
    const tasa = tasasCambio[monedaSeleccionada];
    if (!tasa) return `$${base.toLocaleString('es-AR')} USD`;
    return `${(base * tasa).toLocaleString('es-AR', { maximumFractionDigits: 0 })} ${monedaSeleccionada}`;
  };

  const handleMenu = (id) => {
    setSeccionActiva(id);
    if (id === 'mantenimiento' && onNavegar) {
      onNavegar('mantenimiento');
    }
    if (id === 'mantenimiento-producto' && onNavegar) {
      onNavegar('mantenimiento-producto');
    }
  };

  return (
    <div className={`dashboard-layout ${menuColapsado ? 'colapsado' : ''}`}>
      {/* Sidebar */}
      <aside className="sidebar">
        <div className="sidebar-header">
          <div className="sidebar-logo">
            <svg viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg">
              <circle cx="24" cy="24" r="22" fill="white" fillOpacity="0.15" />
              <path d="M14 18h20M14 24h14M14 30h18" stroke="white" strokeWidth="2.5" strokeLinecap="round" />
              <circle cx="34" cy="30" r="5" fill="white" fillOpacity="0.9" />
              <path d="M32 30l1.5 1.5L36 28" stroke="#6366f1" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </div>
          {!menuColapsado && <span className="sidebar-title">CRM Marketing</span>}
        </div>

        <nav className="sidebar-nav">
          {menuItems.map((item) => (
            <button
              key={item.id}
              className={`nav-item ${seccionActiva === item.id ? 'activo' : ''}`}
              onClick={() => handleMenu(item.id)}
            >
              <span className="nav-icono">{item.icono}</span>
              {!menuColapsado && <span className="nav-etiqueta">{item.etiqueta}</span>}
            </button>
          ))}
        </nav>

        <div className="sidebar-footer">
          <div className="usuario-info">
            <div className="avatar">{usuarioSesion.avatar}</div>
            {!menuColapsado && (
              <div className="usuario-detalle">
                <span className="usuario-nombre">{usuarioSesion.nombre}</span>
                <span className="usuario-rol">{usuarioSesion.rol}</span>
              </div>
            )}
          </div>
        </div>

        <button
          className="btn-colapsar"
          onClick={() => setMenuColapsado(!menuColapsado)}
          aria-label="Colapsar menú"
        >
          {menuColapsado ? '▶' : '◀'}
        </button>
      </aside>

      {/* Contenido principal */}
      <main className="dashboard-main">
        {/* Header */}
        <header className="dashboard-header">
          <div>
            <h1 className="dashboard-titulo">Dashboard</h1>
            <p className="dashboard-subtitulo">Bienvenida, {usuarioSesion.nombre}</p>
          </div>
          <div className="header-acciones">
            <span className="fecha-hoy">
              {new Date().toLocaleDateString('es-ES', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}
            </span>
          </div>
        </header>

        {/* Tarjetas de estadísticas */}
        <section className="stats-grid">
          {tarjetas.map((t) => {
            const crec = t.crecimiento(stats);
            const positivo = crec >= 0;
            const esVentas = t.titulo === 'Ventas del Mes';
            return (
              <div key={t.titulo} className={`stat-card color-${t.color}`}>
                <div className="stat-icono">{t.icono}</div>
                <div className="stat-info">
                  <span className="stat-titulo">{t.titulo}</span>
                  <span className="stat-valor">
                    {esVentas ? ventasConvertidas() : t.valor(stats)}
                  </span>
                  {esVentas && (
                    <select
                      className="moneda-selector"
                      value={monedaSeleccionada}
                      onChange={(e) => setMonedaSeleccionada(e.target.value)}
                      disabled={cargandoTasas}
                    >
                      {cargandoTasas
                        ? <option>Cargando...</option>
                        : listaMonedas.map((m) => <option key={m} value={m}>{m}</option>)
                      }
                    </select>
                  )}
                  <span className={`stat-crecimiento ${positivo ? 'positivo' : 'negativo'}`}>
                    {positivo ? '▲' : '▼'} {Math.abs(crec)}% vs mes anterior
                  </span>
                </div>
              </div>
            );
          })}
        </section>

        {/* Actividad reciente */}
        <section className="actividad-section">
          <h2 className="section-titulo">Actividad Reciente</h2>
          <div className="actividad-lista">
            {actividadReciente.map((item) => (
              <div key={item.id} className="actividad-item">
                <span className="actividad-icono">{item.icono}</span>
                <div className="actividad-detalle">
                  <span className="actividad-desc">{item.descripcion}</span>
                  <span className="actividad-hora">{item.hora}</span>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Accesos rápidos */}
        <section className="accesos-section">
          <h2 className="section-titulo">Accesos Rápidos</h2>
          <div className="accesos-grid">
            <button className="acceso-btn" onClick={() => onNavegar && onNavegar('crear-usuario')}>
              <span>👤</span>
              <span>Nuevo Usuario</span>
            </button>
            <button className="acceso-btn">
              <span>👥</span>
              <span>Nuevo Cliente</span>
            </button>
            <button className="acceso-btn">
              <span>📣</span>
              <span>Nueva Campaña</span>
            </button>
            <button className="acceso-btn">
              <span>📁</span>
              <span>Nuevo Caso</span>
            </button>
          </div>
        </section>
      </main>
    </div>
  );
}
