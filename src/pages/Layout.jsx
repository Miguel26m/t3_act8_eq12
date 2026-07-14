import { useState } from 'react';
import Sidebar from '../components/Sidebar';
import Navbar from '../components/Navbar';
import Inicio from './Inicio';
import Suscripciones from './Suscripciones';
import "../styles/Inicio.css"; 

function Layout({ user, onLogout }) {
  const [pantallaActual, setPantallaActual] = useState('INICIO');
  const [menuAbierto, setMenuAbierto] = useState(false);

  const cambiarPantallaMovil = (pantalla) => {
    setPantallaActual(pantalla);
    setMenuAbierto(false); 
  };

  return (
    <div className="layout-container">
      
      <div className={`mobile-sidebar-drawer ${menuAbierto ? 'open' : ''}`}>
        <Sidebar 
          user={user} 
          setPantalla={cambiarPantallaMovil} 
          pantallaActual={pantallaActual} 
        />
      </div>
      
      <div className="main-content-wrapper">
        <Navbar 
          user={user} 
          title={pantallaActual} 
          menuAbierto={menuAbierto}
          setMenuAbierto={setMenuAbierto}
          onLogout={onLogout} /* 🚨 PASAMOS LA FUNCIÓN DE LOGOUT AL NAVBAR */
        />
        
        <main className="dashboard-content">
          {pantallaActual === 'INICIO' && <Inicio user={user} />}
          {pantallaActual === 'SUSCRIPCIONES' && <Suscripciones />}
        </main>
      </div>
    </div>
  );
}

export default Layout;