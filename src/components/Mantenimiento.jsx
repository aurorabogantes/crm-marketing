import { useState, useEffect } from 'react';
import { fetchUsuarios } from '../api';
import CrearUsuario from './CrearUsuario';
import './Mantenimiento.css';

export default function Mantenimiento({ onNavegar }) {
  const [usuarios, setUsuarios] = useState([]);
  const [busqueda, setBusqueda] = useState('');
  const [filtroEstado, setFiltroEstado] = useState('Todos');
  const [mostrarCrear, setMostrarCrear] = useState(false);
  const [usuarioSesion, setUsuarioSesion] = useState({ correo: '' });

  useEffect(() => {
    fetchUsuarios().then((u) => setUsuarios(u)).catch(() => setUsuarios([]));
  }, []);

  const usuariosFiltrados = usuarios.filter((u) => {
    const coincideBusqueda =
      u.nombre.toLowerCase().includes(busqueda.toLowerCase()) ||
      u.correo.toLowerCase().includes(busqueda.toLowerCase());
    const coincideEstado = filtroEstado === 'Todos' || u.estado === filtroEstado;
    return coincideBusqueda && coincideEstado;
  });

  const toggleEstado = (id) => {
    setUsuarios((prev) =>
      prev.map((u) =>
        u.id === id
          ? { ...u, estado: u.estado === 'Activo' ? 'Inactivo' : 'Activo' }
          : u
      )
    );
  };

  const handleNuevoUsuario = (nuevoUsuario) => {
    setUsuarios((prev) => [
      ...prev,
      {
        ...nuevoUsuario,
        id: prev.length + 1,
        ultimoAcceso: '-',
        avatar: nuevoUsuario.nombre
          .split(' ')
          .map((n) => n[0])
          .join('')
          .substring(0, 2)
          .toUpperCase(),
      },
    ]);
    setMostrarCrear(false);
  };

  if (mostrarCrear) {
    return (
      <CrearUsuario
        onGuardar={handleNuevoUsuario}
        onCancelar={() => setMostrarCrear(false)}
      />
    );
  }

  return (
    <div className="mant-page">
      {/* Header */}
      <div className="mant-header">
        <div className="mant-header-left">
          <button className="btn-volver" onClick={() => onNavegar && onNavegar('dashboard')}>
            ← Volver
          </button>
          <div>
            <h1 className="mant-titulo">Mantenimiento</h1>
            <p className="mant-subtitulo">Gestión de usuarios del sistema</p>
          </div>
        </div>
        <button className="btn-nuevo" onClick={() => setMostrarCrear(true)}>
          + Nuevo Usuario
        </button>
      </div>

      {/* Resumen */}
      <div className="mant-resumen">
        <div className="resumen-item">
          <span className="resumen-numero">{usuarios.length}</span>
          <span className="resumen-label">Total usuarios</span>
        </div>
        <div className="resumen-item">
          <span className="resumen-numero activos">
            {usuarios.filter((u) => u.estado === 'Activo').length}
          </span>
          <span className="resumen-label">Activos</span>
        </div>
        <div className="resumen-item">
          <span className="resumen-numero inactivos">
            {usuarios.filter((u) => u.estado === 'Inactivo').length}
          </span>
          <span className="resumen-label">Inactivos</span>
        </div>
      </div>

      {/* Filtros */}
      <div className="mant-filtros">
        <div className="buscador-wrapper">
          <span className="buscador-icono">🔍</span>
          <input
            type="text"
            className="buscador"
            placeholder="Buscar por nombre o correo..."
            value={busqueda}
            onChange={(e) => setBusqueda(e.target.value)}
          />
        </div>
        <div className="filtro-estado">
          {['Todos', 'Activo', 'Inactivo'].map((estado) => (
            <button
              key={estado}
              className={`filtro-btn ${filtroEstado === estado ? 'activo' : ''}`}
              onClick={() => setFiltroEstado(estado)}
            >
              {estado}
            </button>
          ))}
        </div>
      </div>

      {/* Tabla */}
      <div className="tabla-wrapper">
        <table className="tabla-usuarios">
          <thead>
            <tr>
              <th>Usuario</th>
              <th>Correo</th>
              <th>Rol</th>
              <th>Último acceso</th>
              <th>Estado</th>
              <th>Acciones</th>
            </tr>
          </thead>
          <tbody>
            {usuariosFiltrados.length === 0 ? (
              <tr>
                <td colSpan={6} className="tabla-vacia">
                  No se encontraron usuarios.
                </td>
              </tr>
            ) : (
              usuariosFiltrados.map((u) => (
                <tr key={u.id}>
                  <td>
                    <div className="usuario-cell">
                      <div className="tabla-avatar">{u.avatar}</div>
                      <span>{u.nombre}</span>
                    </div>
                  </td>
                  <td className="correo-cell">{u.correo}</td>
                  <td>
                    <span className={`badge-rol rol-${u.rol.toLowerCase()}`}>{u.rol}</span>
                  </td>
                  <td className="fecha-cell">{u.ultimoAcceso}</td>
                  <td>
                    <span className={`badge-estado ${u.estado === 'Activo' ? 'activo' : 'inactivo'}`}>
                      {u.estado}
                    </span>
                  </td>
                  <td>
                    <div className="acciones-cell">
                      <button
                        className="btn-accion editar"
                        title="Editar"
                        disabled
                      >
                        ✏️
                      </button>
                      <button
                        className={`btn-accion ${u.estado === 'Activo' ? 'desactivar' : 'activar'}`}
                        title={u.estado === 'Activo' ? 'Desactivar' : 'Activar'}
                        onClick={() => toggleEstado(u.id)}
                        disabled={u.correo === usuarioSesion.correo}
                      >
                        {u.estado === 'Activo' ? '🔒' : '🔓'}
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
