import { useState, useEffect } from 'react';
import { fetchRoles } from '../api';
import './CrearUsuario.css';

const camposIniciales = {
  nombre: '',
  apellido: '',
  correo: '',
  rol: '',
  contrasena: '',
  confirmar: '',
  estado: 'Activo',
};

export default function CrearUsuario({ onGuardar, onCancelar }) {
  const [campos, setCampos] = useState(camposIniciales);
  const [errores, setErrores] = useState({});
  const [mostrarPass, setMostrarPass] = useState(false);
  const [guardando, setGuardando] = useState(false);
  const [exitoso, setExitoso] = useState(false);

  const actualizar = (campo, valor) => {
    setCampos((prev) => ({ ...prev, [campo]: valor }));
    if (errores[campo]) setErrores((prev) => ({ ...prev, [campo]: '' }));
  };

  const defaultRoles = [
    { valor: 'administrador', etiqueta: 'Administrador' },
    { valor: 'vendedor', etiqueta: 'Vendedor' },
    { valor: 'marketing', etiqueta: 'Marketing' },
    { valor: 'soporte', etiqueta: 'Soporte' },
  ];
  const [roles, setRoles] = useState(defaultRoles);
  useEffect(() => {
    fetchRoles().then((r) => setRoles(r)).catch(() => setRoles(defaultRoles));
  }, []);

  const validar = () => {
    const e = {};
    if (!campos.nombre.trim()) e.nombre = 'El nombre es obligatorio.';
    if (!campos.apellido.trim()) e.apellido = 'El apellido es obligatorio.';
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!campos.correo.trim()) e.correo = 'El correo es obligatorio.';
    else if (!emailRegex.test(campos.correo)) e.correo = 'Ingrese un correo válido.';
    if (!campos.rol) e.rol = 'Seleccione un rol.';
    if (!campos.contrasena) e.contrasena = 'La contraseña es obligatoria.';
    else if (campos.contrasena.length < 8) e.contrasena = 'Mínimo 8 caracteres.';
    if (!campos.confirmar) e.confirmar = 'Confirme la contraseña.';
    else if (campos.contrasena !== campos.confirmar) e.confirmar = 'Las contraseñas no coinciden.';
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
          nombre: `${campos.nombre} ${campos.apellido}`,
          correo: campos.correo,
          rol: roles.find((r) => r.valor === campos.rol)?.etiqueta || campos.rol,
          estado: campos.estado,
        });
      }, 1200);
    }, 1000);
  };

  const fortaleza = () => {
    const p = campos.contrasena;
    if (!p) return { nivel: 0, texto: '', color: '' };
    let pts = 0;
    if (p.length >= 8) pts++;
    if (/[A-Z]/.test(p)) pts++;
    if (/[0-9]/.test(p)) pts++;
    if (/[^A-Za-z0-9]/.test(p)) pts++;
    const niveles = [
      { nivel: 1, texto: 'Débil', color: '#ef4444' },
      { nivel: 2, texto: 'Regular', color: '#f59e0b' },
      { nivel: 3, texto: 'Buena', color: '#3b82f6' },
      { nivel: 4, texto: 'Fuerte', color: '#10b981' },
    ];
    return niveles[pts - 1] || { nivel: 0, texto: '', color: '' };
  };

  const fort = fortaleza();

  return (
    <div className="crear-page">
      {/* Header */}
      <div className="crear-header">
          <div>
            <h1 className="crear-titulo">Crear Usuario</h1>
            <p className="crear-subtitulo">Complete los datos para registrar un nuevo usuario</p>
          </div>
      </div>

      {/* Formulario */}
      <div className="crear-card">
        {exitoso ? (
          <div className="exito-msg">
            <span className="exito-icono">✅</span>
            <h2>Usuario creado exitosamente</h2>
            <p>Redirigiendo...</p>
          </div>
        ) : (
          <form className="crear-form" onSubmit={handleSubmit} noValidate>
            {/* Sección: Datos personales */}
            <div className="form-seccion">
              <h3 className="seccion-titulo">Datos Personales</h3>
              <div className="form-grid">
                <div className="form-group">
                  <label htmlFor="nombre">Nombre <span className="requerido">*</span></label>
                  <input
                    id="nombre"
                    type="text"
                    value={campos.nombre}
                    onChange={(e) => actualizar('nombre', e.target.value)}
                    placeholder="Ej: Juan"
                    className={errores.nombre ? 'input-error' : ''}
                  />
                  {errores.nombre && <span className="campo-error">{errores.nombre}</span>}
                </div>
                <div className="form-group">
                  <label htmlFor="apellido">Apellido <span className="requerido">*</span></label>
                  <input
                    id="apellido"
                    type="text"
                    value={campos.apellido}
                    onChange={(e) => actualizar('apellido', e.target.value)}
                    placeholder="Ej: Pérez"
                    className={errores.apellido ? 'input-error' : ''}
                  />
                  {errores.apellido && <span className="campo-error">{errores.apellido}</span>}
                </div>
              </div>

              <div className="form-grid">
                <div className="form-group">
                  <label htmlFor="correo">Correo electrónico <span className="requerido">*</span></label>
                  <input
                    id="correo"
                    type="email"
                    value={campos.correo}
                    onChange={(e) => actualizar('correo', e.target.value)}
                    placeholder="usuario@empresa.com"
                    className={errores.correo ? 'input-error' : ''}
                  />
                  {errores.correo && <span className="campo-error">{errores.correo}</span>}
                </div>
                <div className="form-group">
                  <label htmlFor="rol">Rol <span className="requerido">*</span></label>
                  <select
                    id="rol"
                    value={campos.rol}
                    onChange={(e) => actualizar('rol', e.target.value)}
                    className={errores.rol ? 'input-error' : ''}
                  >
                    <option value="">Seleccionar rol...</option>
                    {rolesDisponibles.map((r) => (
                      <option key={r.valor} value={r.valor}>
                        {r.etiqueta}
                      </option>
                    ))}
                  </select>
                  {errores.rol && <span className="campo-error">{errores.rol}</span>}
                </div>
              </div>

              <div className="form-group form-group-inline">
                <label>Estado</label>
                <div className="radio-group">
                  {['Activo', 'Inactivo'].map((est) => (
                    <label key={est} className="radio-label">
                      <input
                        type="radio"
                        name="estado"
                        value={est}
                        checked={campos.estado === est}
                        onChange={() => actualizar('estado', est)}
                      />
                      <span>{est}</span>
                    </label>
                  ))}
                </div>
              </div>
            </div>

            {/* Sección: Seguridad */}
            <div className="form-seccion">
              <h3 className="seccion-titulo">Seguridad</h3>
              <div className="form-grid">
                <div className="form-group">
                  <label htmlFor="contrasena">Contraseña <span className="requerido">*</span></label>
                  <div className="input-wrapper">
                    <input
                      id="contrasena"
                      type={mostrarPass ? 'text' : 'password'}
                      value={campos.contrasena}
                      onChange={(e) => actualizar('contrasena', e.target.value)}
                      placeholder="Mínimo 8 caracteres"
                      className={errores.contrasena ? 'input-error' : ''}
                    />
                    <button
                      type="button"
                      className="toggle-pass"
                      onClick={() => setMostrarPass(!mostrarPass)}
                    >
                      {mostrarPass ? '🙈' : '👁️'}
                    </button>
                  </div>
                  {campos.contrasena && (
                    <div className="fortaleza-wrapper">
                      <div className="fortaleza-bar">
                        {[1, 2, 3, 4].map((n) => (
                          <div
                            key={n}
                            className="fortaleza-seg"
                            style={{
                              background: n <= fort.nivel ? fort.color : '#e2e8f0',
                            }}
                          />
                        ))}
                      </div>
                      <span className="fortaleza-texto" style={{ color: fort.color }}>
                        {fort.texto}
                      </span>
                    </div>
                  )}
                  {errores.contrasena && <span className="campo-error">{errores.contrasena}</span>}
                </div>
                <div className="form-group">
                  <label htmlFor="confirmar">Confirmar contraseña <span className="requerido">*</span></label>
                  <input
                    id="confirmar"
                    type={mostrarPass ? 'text' : 'password'}
                    value={campos.confirmar}
                    onChange={(e) => actualizar('confirmar', e.target.value)}
                    placeholder="Repite la contraseña"
                    className={errores.confirmar ? 'input-error' : ''}
                  />
                  {errores.confirmar && <span className="campo-error">{errores.confirmar}</span>}
                </div>
              </div>
            </div>

            {/* Botones */}
            <div className="crear-acciones">
              <button type="button" className="btn-cancelar" onClick={onCancelar}>
                Cancelar
              </button>
              <button type="submit" className={`btn-guardar ${guardando ? 'loading' : ''}`} disabled={guardando}>
                {guardando ? (
                  <>
                    <span className="spinner" />
                    Guardando...
                  </>
                ) : (
                  'Crear Usuario'
                )}
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
