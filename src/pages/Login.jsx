import { useState } from 'react';
import { loginUser } from '../services/api';
import  "../styles/Login.css";

function Login({ onLoginSuccess }) {
 
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    if (!username.trim() || !password.trim()) {
      setError('Por favor, completa todos los campos.');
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
        <h2 className='login-title'>Iniciar sesión</h2>
        
        <form onSubmit={handleSubmit} className='login-form'>
          {error && <p className='login-error'>{error}</p>}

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
      </div>
    </div>
  );
}

export default Login;