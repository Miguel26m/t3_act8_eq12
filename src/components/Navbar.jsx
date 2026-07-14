import "../styles/Navbar.css";

function Navbar({ user, title, menuAbierto, setMenuAbierto, onLogout }) {
  
  const handleLogout = () => {
    localStorage.removeItem('loggedUser');
    if (onLogout) {
      onLogout(); // Llama a la función principal para regresar al Login
    }
  };

  return (
    <nav className="navbar">
      <div className="navbar-left-section">
        <button 
          className="mobile-hamburger-btn"
          onClick={() => setMenuAbierto(!menuAbierto)}
          aria-label="Menú"
        >
          {menuAbierto ? '✕' : '☰'}
        </button>
        <h2 className="navbar-page-title">{title}</h2>
      </div>

      <div className="navbar-profile-section">
        {user?.image && (
          <img 
            src={user.image} 
            alt="Avatar de usuario" 
            className="navbar-avatar" 
          />
        )}
        <span className="navbar-profile-name">
          {user ? `${user.firstName} ${user.lastName}` : 'Usuario'}
        </span>

        <button className="navbar-logout-btn" onClick={handleLogout}>
          Cerrar sesión
        </button>
      </div>
    </nav>
  );
}

export default Navbar;