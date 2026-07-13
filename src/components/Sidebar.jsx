import "../styles/Sidebar.css";

function Sidebar() {
  return (
    <aside className="sidebar">
      <ul className="sidebar-menu">
        <li className="sidebar-item active">
          <span>Inicio</span>
        </li>
        <li className="sidebar-item">
          <span>Suscripción</span>
        </li>
        <li className="sidebar-item">
          <span>Configuración</span>
        </li>
      </ul>
    </aside>
  );
}

export default Sidebar;