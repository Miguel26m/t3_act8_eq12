import logoImg from '../assets/logo.png';
import "../styles/Navbar.css";

function Navbar({ user, onLogout }) {
  const handleLogout = () => {
    localStorage.removeItem('loggedUser');
    onLogout(null);
  };

  return (
    <nav className="navbar">
      <div className="navbar-brand-zone">
        <h3 className="navbar-title">GASTOMETRO</h3>
        <img src={logoImg} alt="Logo Gastometro" className="navbar-logo-img" />
      </div>
      
      <div className="navbar-user-zone">
        <span className="navbar-username">
          {user ? `${user.firstName} ${user.lastName}` : 'Usuario'}
        </span>
        {user?.image && (
          <img 
            src={user.image} 
            alt="Avatar de usuario" 
            className="navbar-avatar" 
          />
        )}
        <button onClick={handleLogout} className="navbar-logout-btn">
          Cerrar sesión
        </button>
      </div>
    </nav>
  );
}

export default Navbar;