import { useState } from 'react';
import { usuariosActuales } from '../data/mockData';
import './Login.css';

export default function Login({ onLogin }) {
  const [correo, setCorreo] = useState('');
  const [contrasena, setContrasena] = useState('');
  const [mostrarPassword, setMostrarPassword] = useState(false);
  const [error, setError] = useState('');
  const [cargando, setCargando] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    if (!correo || !contrasena) {
      setError('Debe completar los campos obligatorios.');
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(correo)) {
      setError('Ingrese un correo válido.');
      return;
    }

    setCargando(true);

    // Aquí se conectará con el backend / API
    // Ejemplo: POST /api/auth/login { correo, contrasena }
    setTimeout(() => {
      setCargando(false);
      const usuario = usuariosActuales.find(
        (u) => u.correo === correo && u.contrasena === contrasena
      );
      if (usuario) {
        if (usuario.estado === 'Inactivo') {
          setError('Tu cuenta está desactivada. Contacta al administrador.');
        } else if (onLogin) {
          onLogin();
        }
      } else {
        setError('Usuario y/o contraseña incorrecta.');
      }
    }, 1500);
  };

  return (
    <div className="login-page">
      {/* Panel izquierdo decorativo */}
      <div className="login-panel-left">
        <div className="login-brand">
          <div className="login-logo">
            <svg viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg">
              <circle cx="24" cy="24" r="22" fill="white" fillOpacity="0.15" />
              <path
                d="M14 18h20M14 24h14M14 30h18"
                stroke="white"
                strokeWidth="2.5"
                strokeLinecap="round"
              />
              <circle cx="34" cy="30" r="5" fill="white" fillOpacity="0.9" />
              <path d="M32 30l1.5 1.5L36 28" stroke="#6366f1" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </div>
          <h1 className="login-brand-title">CRM Marketing</h1>
          <p className="login-brand-subtitle">
            Gestión integral de clientes,<br />campañas y relaciones comerciales.
          </p>
        </div>

        <div className="login-features">
          <div className="feature-item">
            <span className="feature-icon">📊</span>
            <span>Seguimiento de campañas</span>
          </div>
          <div className="feature-item">
            <span className="feature-icon">👥</span>
            <span>Gestión de clientes</span>
          </div>
          <div className="feature-item">
            <span className="feature-icon">🎯</span>
            <span>Promociones y descuentos</span>
          </div>
          <div className="feature-item">
            <span className="feature-icon">📁</span>
            <span>Control de casos</span>
          </div>
        </div>
      </div>

      {/* Panel derecho con el formulario */}
      <div className="login-panel-right">
        <div className="login-form-container">
          <div className="login-form-header">
            <h2>Iniciar sesión</h2>
            <p>Ingresa tus credenciales para continuar</p>
          </div>

          <form className="login-form" onSubmit={handleSubmit} noValidate>
            <div className="form-group">
              <label htmlFor="correo">Correo electrónico</label>
              <div className="input-wrapper">
                <span className="input-icon">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
                    <polyline points="22,6 12,13 2,6" />
                  </svg>
                </span>
                <input
                  id="correo"
                  type="email"
                  value={correo}
                  onChange={(e) => setCorreo(e.target.value)}
                  placeholder="usuario@empresa.com"
                  autoComplete="email"
                  autoFocus
                />
              </div>
            </div>

            <div className="form-group">
              <label htmlFor="contrasena">Contraseña</label>
              <div className="input-wrapper">
                <span className="input-icon">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <rect x="3" y="11" width="18" height="11" rx="2" ry="2" />
                    <path d="M7 11V7a5 5 0 0 1 10 0v4" />
                  </svg>
                </span>
                <input
                  id="contrasena"
                  type={mostrarPassword ? 'text' : 'password'}
                  value={contrasena}
                  onChange={(e) => setContrasena(e.target.value)}
                  placeholder="••••••••"
                  autoComplete="current-password"
                />
                <button
                  type="button"
                  className="toggle-password"
                  onClick={() => setMostrarPassword(!mostrarPassword)}
                  aria-label={mostrarPassword ? 'Ocultar contraseña' : 'Mostrar contraseña'}
                >
                  {mostrarPassword ? (
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94" />
                      <path d="M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19" />
                      <line x1="1" y1="1" x2="23" y2="23" />
                    </svg>
                  ) : (
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" />
                      <circle cx="12" cy="12" r="3" />
                    </svg>
                  )}
                </button>
              </div>
            </div>

            <div className="form-options">
              <label className="checkbox-label">
                <input type="checkbox" />
                <span>Recordarme</span>
              </label>
              <a href="#" className="forgot-link">¿Olvidaste tu contraseña?</a>
            </div>

            {error && (
              <div className="form-error" role="alert">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <circle cx="12" cy="12" r="10" />
                  <line x1="12" y1="8" x2="12" y2="12" />
                  <line x1="12" y1="16" x2="12.01" y2="16" />
                </svg>
                {error}
              </div>
            )}

            <button
              type="submit"
              className={`btn-login ${cargando ? 'loading' : ''}`}
              disabled={cargando}
            >
              {cargando ? (
                <>
                  <span className="spinner" />
                  Verificando...
                </>
              ) : (
                'Iniciar sesión'
              )}
            </button>
          </form>

          <p className="login-footer">
            Sistema CRM &copy; {new Date().getFullYear()} · Todos los derechos reservados
          </p>
        </div>
      </div>
    </div>
  );
}
