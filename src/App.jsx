import { useState } from 'react'
import Login from './components/Login'
import Dashboard from './components/Dashboard'
import Mantenimiento from './components/Mantenimiento'
import CrearUsuario from './components/CrearUsuario'
import MantenimientoProducto from './components/MantenimientoProducto'

function App() {
  const [pantalla, setPantalla] = useState('login')

  const handleLogin = () => setPantalla('dashboard')
  const handleNavegar = (destino) => setPantalla(destino)

  if (pantalla === 'login') return <Login onLogin={handleLogin} />
  if (pantalla === 'dashboard') return <Dashboard onNavegar={handleNavegar} />
  if (pantalla === 'mantenimiento') return <Mantenimiento onNavegar={handleNavegar} />
  if (pantalla === 'crear-usuario') return <CrearUsuario onGuardar={() => setPantalla('mantenimiento')} onCancelar={() => setPantalla('mantenimiento')} />
  if (pantalla === 'mantenimiento-producto') return <MantenimientoProducto onNavegar={handleNavegar} />

  return <Dashboard onNavegar={handleNavegar} />
}

export default App
