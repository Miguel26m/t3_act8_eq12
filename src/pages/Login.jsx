import { useState } from 'react';
import { loginUser } from '../services/api';
import logoImg from '../assets/logo.png';
import  "../styles/Login.css";

function Login({ onLoginSuccess }) {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [showTooltip, setShowTooltip] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setShowTooltip(false);

    if (!username.trim() || !password.trim()) {
      setError('Por favor, completa todos los campos.');
      setShowTooltip(true);
      setTimeout(() => {
        setShowTooltip(false);
      }, 4000);
      return;
    }

    setLoading(true);
    try {
      const userData = await loginUser(username, password);
      localStorage.setItem('loggedUser', JSON.stringify(userData));
      onLoginSuccess(userData);
    } catch (err) {
      setError(err.message || 'Correo o contraseña incorrectos.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className='login-background'>
      <div className='login-card'>
        
        <div className='logo-container-wrapper'>
          <img 
            src={logoImg} 
            alt="Logo Gastometro" 
            className='login-main-logo'
          />
          {showTooltip && (
            <div className='logo-balloon-tooltip'>
              {error}
            </div>
          )}
        </div>

        <h2 className='login-title'>Iniciar sesión</h2>
        
        <form onSubmit={handleSubmit} className='login-form'>
          <label className='login-label'>Correo electronico</label>
          <input 
            type="text" 
            placeholder="correo@ejemplo.com" 
            value={username} 
            onChange={(e) => setUsername(e.target.value)}
            className='login-input'
          />

          <label className='login-label'>Contraseña</label>
          <input 
            type="password" 
            placeholder="********" 
            value={password} 
            onChange={(e) => setPassword(e.target.value)}
            className='login-input'
          />
          
          <button type="submit" disabled={loading} className='login-button'>
            {loading ? 'Entrando' : 'Entrar'}
          </button>
        </form>

        <div style={{ textAlign: 'center', marginTop: '25px' }}>
          <span style={{ color: '#b0b5c1', fontSize: '14px' }}>¿No tienes una cuenta? </span>
          <a 
            href="#crear-cuenta" 
            style={{ color: '#00e6b8', fontSize: '14px', textDecoration: 'none', fontWeight: 'bold' }}
            onClick={(e) => {
              e.preventDefault();
              alert("Función de registro simulada (esta opción no está disponible actualmente).");
            }}
          >
            Crear cuenta
          </a>
        </div>
      </div>
    </div>
  );
}

export default Login;