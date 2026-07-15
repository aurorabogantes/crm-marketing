import { useState } from "react";

import Login from "./components/Login";
import Dashboard from "./components/Dashboard";
import Mantenimiento from "./components/Mantenimiento";
import CrearUsuario from "./components/CrearUsuario";
import MantenimientoProducto from "./components/MantenimientoProducto";

import Layout from "./components/Layout";

function App() {

  const [pantalla, setPantalla] = useState("login");

  const handleLogin = () => setPantalla("dashboard");

  const handleNavegar = (destino) => setPantalla(destino);


  return (
    <Layout onNavegar={handleNavegar}>

      {pantalla === "login" && (
        <Login onLogin={handleLogin} />
      )}

      {pantalla === "dashboard" && (
        <Dashboard onNavegar={handleNavegar} />
      )}

      {pantalla === "mantenimiento" && (
        <Mantenimiento onNavegar={handleNavegar} />
      )}

      {pantalla === "crear-usuario" && (
        <CrearUsuario
          onGuardar={() => setPantalla("mantenimiento")}
          onCancelar={() => setPantalla("mantenimiento")}
        />
      )}

      {pantalla === "mantenimiento-producto" && (
        <MantenimientoProducto
          onNavegar={handleNavegar}
        />
      )}

    </Layout>
  );

}

export default App;