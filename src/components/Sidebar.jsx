import "./Dashboard.css";

const menuItems = [
  { id: "dashboard", icono: "📊", etiqueta: "Dashboard" },
  { id: "mantenimiento", icono: "👤", etiqueta: "Usuarios" },
  { id: "crear-usuario", icono: "➕", etiqueta: "Crear Usuario" },
  { id: "mantenimiento-producto", icono: "📦", etiqueta: "Productos" },
  { id: "login", icono: "🔑", etiqueta: "Login" },
];

export default function Sidebar({ onNavegar }) {
  return (
    <aside className="sidebar">
      <div className="sidebar-header">
        <div className="sidebar-logo">
          <svg
            viewBox="0 0 48 48"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <circle
              cx="24"
              cy="24"
              r="22"
              fill="white"
              fillOpacity="0.15"
            />
            <path
              d="M14 18h20M14 24h14M14 30h18"
              stroke="white"
              strokeWidth="2.5"
              strokeLinecap="round"
            />
          </svg>
        </div>

        <span className="sidebar-title">CRM Marketing</span>
      </div>

      <nav className="sidebar-nav">
        {menuItems.map((item) => (
          <button
            key={item.id}
            className="nav-item"
            onClick={() => onNavegar(item.id)}
          >
            <span className="nav-icono">{item.icono}</span>
            <span className="nav-etiqueta">{item.etiqueta}</span>
          </button>
        ))}
      </nav>

      <div className="sidebar-footer">
        <button
          className="nav-item"
          onClick={() => onNavegar("login")}
        >
          <span className="nav-icono">🚪</span>
          <span className="nav-etiqueta">Cerrar sesión</span>
        </button>
      </div>
    </aside>
  );
}