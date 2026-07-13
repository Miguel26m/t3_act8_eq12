function Inicio({ user }) {
  return (
    <>
      <h2>¡Bienvenido al Sistema, {user?.firstName}!</h2>
      <p>Has iniciado sesión de manera exitosa. Esta es tu sección protegida.</p>
      
      <div className="dummy-card">
        <h4>Información de tu cuenta</h4>
        <p><strong>Usuario:</strong> {user?.username}</p>
        <p><strong>Email:</strong> {user?.email}</p>
      </div>
    </>
  );
}

export default Inicio;