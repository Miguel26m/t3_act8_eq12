import logoImg from '../assets/logo.png';
import "../styles/Sidebar.css";

function Sidebar({ pantallaActual, setPantalla }) {
  return (
    <aside className="sidebar">
      <div className="sidebar-brand-zone">
        <img src={logoImg} alt="Logo Gastometro" className="sidebar-logo-img" />
        <h3 className="sidebar-title">GASTOMETRO</h3>
      </div>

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
        
        <li className="sidebar-item style-disabled">
          <span className="square-icon"></span> Promociones
        </li>
        <li className="sidebar-item style-disabled">
          <span className="square-icon"></span> Configuración
        </li>
      </ul>
      
    </aside>
  );
}

export default Sidebar;