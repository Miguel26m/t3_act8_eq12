import Navbar from '../components/Navbar';
import "../styles/Inicio.css";

function Inicio({ user, onLogout }) {
  return (
    <div className="layout-container">
      {/* Navbar en la parte superior */}
      <Navbar user={user} onLogout={onLogout} />
      
      <div className="main-content-wrapper">
        {/* Contenido principal ocupando todo el ancho de la pantalla */}
        <main className="dashboard-content">
          <h2>¡Bienvenido al Sistema, {user?.firstName}!</h2>
          <p>Has iniciado sesión de manera exitosa. Esta es tu sección protegida.</p>
          
          <div className="dummy-card">
            <h4>Información de tu cuenta</h4>
            <p><strong>Usuario:</strong> {user?.username}</p>
            <p><strong>Email:</strong> {user?.email}</p>
          </div>
        </main>
      </div>
    </div>
  );
}

export default Inicio;