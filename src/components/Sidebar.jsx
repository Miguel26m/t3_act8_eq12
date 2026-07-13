import logoImg from '../assets/logo.png';
import "../styles/Sidebar.css";

function Sidebar({ user, onLogout, setPantalla, pantallaActual }) {
  const handleLogout = () => {
    localStorage.removeItem('loggedUser');
    onLogout(null);
  };

  return (
    <aside className="sidebar">
      {/* Zona Superior: Logo e Identidad */}
      <div className="sidebar-brand-zone">
        <img src={logoImg} alt="Logo Gastometro" className="sidebar-logo-img" />
        <h3 className="sidebar-title">GASTOMETRO</h3>
      </div>

      {/* Menú Central */}
      <ul className="sidebar-menu">
        <li 
          className={`sidebar-item ${pantallaActual === 'INICIO' ? 'active' : ''}`}
          onClick={() => setPantalla('INICIO')}
        >
          <span className="square-icon"></span> Inicio
        </li>
        <li 
          className={`sidebar-item ${pantallaActual === 'SUSCRIPCIONES' ? 'active' : ''}`}
          onClick={() => setPantalla('SUSCRIPCIONES')}
        >
          <span className="square-icon"></span> Suscripciones
        </li>
        
        {/* Desactivados temporalmente en la lógica, pero visibles en diseño */}
        <li className="sidebar-item style-disabled">
          <span className="square-icon"></span> Promociones
        </li>
        <li className="sidebar-item style-disabled">
          <span className="square-icon"></span> Configuración
        </li>
      </ul>

      {/* Zona Inferior: Usuario y Cerrar Sesión */}
      <div className="sidebar-user-section">
        <div className="sidebar-user-info">
          <span className="sidebar-username">
            {user ? `${user.firstName} ${user.lastName}` : 'Usuario'}
          </span>
          <span className="sidebar-logout-text">Cerrar sesión</span>
        </div>
        <button onClick={handleLogout} className="sidebar-logout-btn">
          ←
        </button>
      </div>
    </aside>
  );
}

export default Sidebar;