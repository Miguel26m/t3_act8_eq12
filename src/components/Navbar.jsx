import "../styles/Navbar.css";

function Navbar({ user, title }) {
  return (
    <nav className="navbar">
      <div className="navbar-left-section">
        {/* Cambia dinámicamente según la opción seleccionada */}
        <h2 className="navbar-page-title">{title}</h2>
        
        {/* Buscador central */}
        <div className="navbar-search-container">
          <input 
            type="text" 
            placeholder="BUSCAR REGISTROS" 
            className="navbar-search-input" 
          />
          <button className="navbar-search-button">Buscar</button>
        </div>
      </div>

      {/* Perfil del usuario a la derecha */}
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
      </div>
    </nav>
  );
}

export default Navbar;