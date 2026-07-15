import Sidebar from "./Sidebar";
import "./Layout.css";

export default function Layout({ children, onNavegar }) {
  return (
    <div className="layout">
      <Sidebar onNavegar={onNavegar} />

      <main className="contenido">
        {children}
      </main>
    </div>
  );
}