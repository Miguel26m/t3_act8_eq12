import { useState } from 'react';
import Sidebar from '../components/Sidebar';
import Navbar from '../components/Navbar';
import Inicio from './Inicio';
import Suscripciones from './Suscripciones';
import "../styles/Inicio.css"; 

function Layout({ user, onLogout }) {
  const [pantallaActual, setPantallaActual] = useState('INICIO');

  return (
    <div className="layout-container">
      <Sidebar 
        user={user} 
        onLogout={onLogout} 
        setPantalla={setPantallaActual} 
        pantallaActual={pantallaActual} 
      />
      
      <div className="main-content-wrapper">
        <Navbar user={user} title={pantallaActual} />
        
        <main className="dashboard-content">
          {pantallaActual === 'INICIO' && <Inicio user={user} />}
          {pantallaActual === 'SUSCRIPCIONES' && <Suscripciones />}
        </main>
      </div>
    </div>
  );
}

export default Layout;