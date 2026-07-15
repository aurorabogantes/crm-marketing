import { useState, useEffect } from 'react';
import { productosActuales } from '../data/mockData';
import CrearProducto from './CrearProducto';
import './MantenimientoProducto.css';

export default function MantenimientoProducto({ onNavegar }) {
  const [productos, setProductos] = useState(productosActuales);
  const [busqueda, setBusqueda] = useState('');
  const [filtroEstado, setFiltroEstado] = useState('Todos');
  const [filtroCategoria, setFiltroCategoria] = useState('Todas');
  const [vista, setVista] = useState('lista'); // 'lista' | 'crear' | 'editar'
  const [productoEditar, setProductoEditar] = useState(null);

  const [tasasCambio, setTasasCambio] = useState({});
  const [listaMonedas, setListaMonedas] = useState([]);
  const [monedaSeleccionada, setMonedaSeleccionada] = useState('USD');
  const [cargandoTasas, setCargandoTasas] = useState(true);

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

  const convertirPrecio = (precioUSD) => {
    if (monedaSeleccionada === 'USD') return `$${precioUSD.toFixed(2)}`;
    const tasa = tasasCambio[monedaSeleccionada];
    if (!tasa) return `$${precioUSD.toFixed(2)}`;
    return `${(precioUSD * tasa).toLocaleString('es-AR', { maximumFractionDigits: 2 })} ${monedaSeleccionada}`;
  };

  const categorias = ['Todas', ...new Set(productos.map((p) => p.categoria))];

  const productosFiltrados = productos.filter((p) => {
    const coincideBusqueda =
      p.nombre.toLowerCase().includes(busqueda.toLowerCase()) ||
      p.codigo.toLowerCase().includes(busqueda.toLowerCase());
    const coincideEstado = filtroEstado === 'Todos' || p.estado === filtroEstado;
    const coincideCategoria = filtroCategoria === 'Todas' || p.categoria === filtroCategoria;
    return coincideBusqueda && coincideEstado && coincideCategoria;
  });

  const toggleEstado = (id) => {
    setProductos((prev) =>
      prev.map((p) =>
        p.id === id
          ? { ...p, estado: p.estado === 'Activo' ? 'Inactivo' : 'Activo' }
          : p
      )
    );
  };

  const eliminarProducto = (id) => {
    setProductos((prev) => prev.filter((p) => p.id !== id));
  };

  const handleNuevoProducto = (nuevoProducto) => {
    setProductos((prev) => [
      ...prev,
      { ...nuevoProducto, id: Date.now() },
    ]);
    setVista('lista');
  };

  const handleActualizarProducto = (datosActualizados) => {
    setProductos((prev) =>
      prev.map((p) =>
        p.id === productoEditar.id ? { ...p, ...datosActualizados } : p
      )
    );
    setProductoEditar(null);
    setVista('lista');
  };

  const abrirEditar = (producto) => {
    setProductoEditar(producto);
    setVista('editar');
  };

  if (vista === 'crear') {
    return (
      <CrearProducto
        onGuardar={handleNuevoProducto}
        onCancelar={() => setVista('lista')}
      />
    );
  }

  if (vista === 'editar') {
    return (
      <CrearProducto
        productoEditar={productoEditar}
        onGuardar={handleActualizarProducto}
        onCancelar={() => { setProductoEditar(null); setVista('lista'); }}
      />
    );
  }

  return (
    <div className="mant-prod-page">
      {/* Header */}
      <div className="mant-prod-header">
        <div className="mant-prod-header-left">
          <button
            className="btn-volver-mp"
            onClick={() => onNavegar && onNavegar('dashboard')}
          >
            ← Volver
          </button>
          <div>
            <h1 className="mant-prod-titulo">Mantenimiento</h1>
            <p className="mant-prod-subtitulo">Gestión de productos del catálogo</p>
          </div>
        </div>
        <button className="btn-nuevo-prod" onClick={() => setVista('crear')}>
          + Nuevo Producto
        </button>
      </div>

      {/* Resumen */}
      <div className="mant-prod-resumen">
        <div className="prod-resumen-item">
          <span className="prod-resumen-numero">{productos.length}</span>
          <span className="prod-resumen-label">Total productos</span>
        </div>
        <div className="prod-resumen-item">
          <span className="prod-resumen-numero prod-activos">
            {productos.filter((p) => p.estado === 'Activo').length}
          </span>
          <span className="prod-resumen-label">Activos</span>
        </div>
        <div className="prod-resumen-item">
          <span className="prod-resumen-numero prod-inactivos">
            {productos.filter((p) => p.estado === 'Inactivo').length}
          </span>
          <span className="prod-resumen-label">Inactivos</span>
        </div>
        <div className="prod-resumen-item">
          <span className="prod-resumen-numero prod-categorias">
            {new Set(productos.map((p) => p.categoria)).size}
          </span>
          <span className="prod-resumen-label">Categorías</span>
        </div>
      </div>

      {/* Filtros */}
      <div className="mant-prod-filtros">
        <div className="prod-buscador-wrapper">
          <span className="prod-buscador-icono">🔍</span>
          <input
            type="text"
            className="prod-buscador"
            placeholder="Buscar por nombre o código..."
            value={busqueda}
            onChange={(e) => setBusqueda(e.target.value)}
          />
        </div>
        <div className="prod-filtro-grupo">
          <label className="prod-filtro-label">Estado</label>
          <div className="prod-filtro-btns">
            {['Todos', 'Activo', 'Inactivo'].map((op) => (
              <button
                key={op}
                className={`prod-filtro-btn ${filtroEstado === op ? 'activo' : ''}`}
                onClick={() => setFiltroEstado(op)}
              >
                {op}
              </button>
            ))}
          </div>
        </div>
        <div className="prod-filtro-grupo">
          <label className="prod-filtro-label">Categoría</label>
          <div className="prod-filtro-btns">
            {categorias.map((cat) => (
              <button
                key={cat}
                className={`prod-filtro-btn ${filtroCategoria === cat ? 'activo' : ''}`}
                onClick={() => setFiltroCategoria(cat)}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>
        <div className="prod-filtro-grupo">
          <label className="prod-filtro-label">Moneda</label>
          <select
            className="prod-moneda-selector"
            value={monedaSeleccionada}
            onChange={(e) => setMonedaSeleccionada(e.target.value)}
            disabled={cargandoTasas}
          >
            {cargandoTasas
              ? <option>Cargando...</option>
              : listaMonedas.map((m) => <option key={m} value={m}>{m}</option>)
            }
          </select>
        </div>
      </div>

      {/* Tabla */}
      <div className="tabla-prod-wrapper">
        <table className="tabla-productos">
          <thead>
            <tr>
              <th>Producto</th>
              <th>Código</th>
              <th>Categoría</th>
              <th>Precio</th>
              <th>Stock</th>
              <th>Estado</th>
              <th>Acciones</th>
            </tr>
          </thead>
          <tbody>
            {productosFiltrados.length === 0 ? (
              <tr>
                <td colSpan={7} className="tabla-prod-vacia">
                  No se encontraron productos.
                </td>
              </tr>
            ) : (
              productosFiltrados.map((p) => (
                <tr key={p.id}>
                  <td>
                    <div className="prod-nombre-cell">
                      <div className="prod-icono-categoria">
                        {iconoCategoria(p.categoria)}
                      </div>
                      <span className="prod-nombre">{p.nombre}</span>
                    </div>
                  </td>
                  <td>
                    <span className="prod-codigo-badge">{p.codigo}</span>
                  </td>
                  <td>
                    <span className={`badge-cat cat-${p.categoria.toLowerCase()}`}>
                      {p.categoria}
                    </span>
                  </td>
                  <td className="prod-precio-cell">
                    {convertirPrecio(p.precio)}
                  </td>
                  <td className={`prod-stock-cell ${p.stock <= 10 ? 'stock-bajo' : ''}`}>
                    {p.stock === 999 ? '∞' : p.stock}
                  </td>
                  <td>
                    <span
                      className={`badge-estado-prod ${
                        p.estado === 'Activo' ? 'activo' : 'inactivo'
                      }`}
                    >
                      {p.estado}
                    </span>
                  </td>
                  <td>
                    <div className="prod-acciones-cell">
                      <button
                        className="btn-accion-prod editar"
                        title="Editar"
                        onClick={() => abrirEditar(p)}
                      >
                        ✏️
                      </button>
                      <button
                        className={`btn-accion-prod ${
                          p.estado === 'Activo' ? 'desactivar' : 'activar'
                        }`}
                        title={p.estado === 'Activo' ? 'Desactivar' : 'Activar'}
                        onClick={() => toggleEstado(p.id)}
                      >
                        {p.estado === 'Activo' ? '🔒' : '🔓'}
                      </button>
                      <button
                        className="btn-accion-prod eliminar"
                        title="Eliminar"
                        onClick={() => eliminarProducto(p.id)}
                      >
                        🗑️
                      </button>
                    </div>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}

function iconoCategoria(categoria) {
  const iconos = {
    Software: '💻',
    Servicio: '🛎️',
    Soporte: '🔧',
    Hardware: '🖥️',
  };
  return iconos[categoria] ?? '📦';
}
