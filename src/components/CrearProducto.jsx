import { useState } from 'react';
import { categoriasDisponibles } from '../data/mockData';
import './CrearProducto.css';

const camposIniciales = {
  nombre: '',
  codigo: '',
  categoria: '',
  precio: '',
  stock: '',
  estado: 'Activo',
};

export default function CrearProducto({ onGuardar, onCancelar, productoEditar }) {
  const [campos, setCampos] = useState(
    productoEditar
      ? {
          nombre: productoEditar.nombre,
          codigo: productoEditar.codigo,
          categoria: productoEditar.categoria.toLowerCase(),
          precio: String(productoEditar.precio),
          stock: String(productoEditar.stock),
          estado: productoEditar.estado,
        }
      : camposIniciales
  );
  const [errores, setErrores] = useState({});
  const [guardando, setGuardando] = useState(false);
  const [exitoso, setExitoso] = useState(false);

  const modoEdicion = !!productoEditar;

  const actualizar = (campo, valor) => {
    setCampos((prev) => ({ ...prev, [campo]: valor }));
    if (errores[campo]) setErrores((prev) => ({ ...prev, [campo]: '' }));
  };

  const validar = () => {
    const e = {};
    if (!campos.nombre.trim()) e.nombre = 'El nombre es obligatorio.';
    if (!campos.codigo.trim()) e.codigo = 'El código es obligatorio.';
    if (!campos.categoria) e.categoria = 'Seleccione una categoría.';
    if (!campos.precio) {
      e.precio = 'El precio es obligatorio.';
    } else if (isNaN(Number(campos.precio)) || Number(campos.precio) < 0) {
      e.precio = 'Ingrese un precio válido.';
    }
    if (!campos.stock) {
      e.stock = 'El stock es obligatorio.';
    } else if (!Number.isInteger(Number(campos.stock)) || Number(campos.stock) < 0) {
      e.stock = 'Ingrese un stock válido (número entero).';
    }
    return e;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const e2 = validar();
    if (Object.keys(e2).length > 0) {
      setErrores(e2);
      return;
    }
    setGuardando(true);
    setTimeout(() => {
      setGuardando(false);
      setExitoso(true);
      setTimeout(() => {
        onGuardar({
          nombre: campos.nombre.trim(),
          codigo: campos.codigo.trim().toUpperCase(),
          categoria:
            categoriasDisponibles.find((c) => c.valor === campos.categoria)?.etiqueta ||
            campos.categoria,
          precio: parseFloat(campos.precio),
          stock: parseInt(campos.stock, 10),
          estado: campos.estado,
        });
      }, 1200);
    }, 1000);
  };

  return (
    <div className="crear-prod-page">
      {/* Header */}
      <div className="crear-prod-header">
        <div className="crear-prod-header-left">
          <button className="btn-volver-prod" onClick={onCancelar}>
            ← Volver
          </button>
          <div>
            <h1 className="crear-prod-titulo">
              {modoEdicion ? 'Editar Producto' : 'Crear Producto'}
            </h1>
            <p className="crear-prod-subtitulo">
              {modoEdicion
                ? 'Modifique los datos del producto'
                : 'Complete los datos para registrar un nuevo producto'}
            </p>
          </div>
        </div>
      </div>

      {/* Card formulario */}
      <div className="crear-prod-card">
        {exitoso ? (
          <div className="prod-exito-msg">
            <span className="prod-exito-icono">✅</span>
            <h2>{modoEdicion ? 'Producto actualizado' : 'Producto creado exitosamente'}</h2>
            <p>Redirigiendo...</p>
          </div>
        ) : (
          <form className="crear-prod-form" onSubmit={handleSubmit} noValidate>
            {/* Identificación */}
            <div className="prod-form-seccion">
              <h3 className="prod-seccion-titulo">Identificación</h3>
              <div className="prod-form-grid">
                <div className="prod-form-group">
                  <label htmlFor="prod-nombre">
                    Nombre del producto <span className="prod-requerido">*</span>
                  </label>
                  <input
                    id="prod-nombre"
                    type="text"
                    value={campos.nombre}
                    onChange={(e) => actualizar('nombre', e.target.value)}
                    placeholder="Ej: Plan Básico CRM"
                    className={errores.nombre ? 'prod-input-error' : ''}
                  />
                  {errores.nombre && <span className="prod-error-msg">{errores.nombre}</span>}
                </div>
                <div className="prod-form-group">
                  <label htmlFor="prod-codigo">
                    Código / SKU <span className="prod-requerido">*</span>
                  </label>
                  <input
                    id="prod-codigo"
                    type="text"
                    value={campos.codigo}
                    onChange={(e) => actualizar('codigo', e.target.value)}
                    placeholder="Ej: PRD-001"
                    className={errores.codigo ? 'prod-input-error' : ''}
                  />
                  {errores.codigo && <span className="prod-error-msg">{errores.codigo}</span>}
                </div>
                <div className="prod-form-group">
                  <label htmlFor="prod-categoria">
                    Categoría <span className="prod-requerido">*</span>
                  </label>
                  <select
                    id="prod-categoria"
                    value={campos.categoria}
                    onChange={(e) => actualizar('categoria', e.target.value)}
                    className={errores.categoria ? 'prod-input-error' : ''}
                  >
                    <option value="">Seleccionar categoría</option>
                    {categoriasDisponibles.map((c) => (
                      <option key={c.valor} value={c.valor}>
                        {c.etiqueta}
                      </option>
                    ))}
                  </select>
                  {errores.categoria && (
                    <span className="prod-error-msg">{errores.categoria}</span>
                  )}
                </div>
              </div>
            </div>

            {/* Precios e inventario */}
            <div className="prod-form-seccion">
              <h3 className="prod-seccion-titulo">Precio e Inventario</h3>
              <div className="prod-form-grid">
                <div className="prod-form-group">
                  <label htmlFor="prod-precio">
                    Precio (USD) <span className="prod-requerido">*</span>
                  </label>
                  <div className="prod-precio-wrapper">
                    <span className="prod-precio-simbolo">$</span>
                    <input
                      id="prod-precio"
                      type="number"
                      min="0"
                      step="0.01"
                      value={campos.precio}
                      onChange={(e) => actualizar('precio', e.target.value)}
                      placeholder="0.00"
                      className={errores.precio ? 'prod-input-error prod-precio-input' : 'prod-precio-input'}
                    />
                  </div>
                  {errores.precio && <span className="prod-error-msg">{errores.precio}</span>}
                </div>
                <div className="prod-form-group">
                  <label htmlFor="prod-stock">
                    Stock disponible <span className="prod-requerido">*</span>
                  </label>
                  <input
                    id="prod-stock"
                    type="number"
                    min="0"
                    step="1"
                    value={campos.stock}
                    onChange={(e) => actualizar('stock', e.target.value)}
                    placeholder="Ej: 100"
                    className={errores.stock ? 'prod-input-error' : ''}
                  />
                  {errores.stock && <span className="prod-error-msg">{errores.stock}</span>}
                </div>
              </div>
            </div>

            {/* Estado */}
            <div className="prod-form-seccion">
              <h3 className="prod-seccion-titulo">Estado</h3>
              <div className="prod-estado-opciones">
                {['Activo', 'Inactivo'].map((op) => (
                  <label key={op} className="prod-radio-label">
                    <input
                      type="radio"
                      name="estado"
                      value={op}
                      checked={campos.estado === op}
                      onChange={() => actualizar('estado', op)}
                    />
                    <span className={`prod-radio-badge ${op === 'Activo' ? 'activo' : 'inactivo'}`}>
                      {op}
                    </span>
                  </label>
                ))}
              </div>
            </div>

            {/* Botones */}
            <div className="prod-form-acciones">
              <button type="button" className="btn-cancelar-prod" onClick={onCancelar}>
                Cancelar
              </button>
              <button type="submit" className="btn-guardar-prod" disabled={guardando}>
                {guardando
                  ? 'Guardando...'
                  : modoEdicion
                  ? 'Guardar cambios'
                  : 'Crear producto'}
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
