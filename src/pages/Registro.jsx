import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import registroImg from '../assets/registro.png';
import registro2Img from '../assets/registro2.png';
import "../styles/Login.css";

function Registro() {
  const [nombre, setNombre] = useState('');
  const [correo, setCorreo] = useState('');
  const [usuario, setUsuario] = useState('');
  const [password, setPassword] = useState('');
  const [mensaje, setMensaje] = useState('');
  const [showTooltip, setShowTooltip] = useState(false);
  const navigate = useNavigate();

  const handleRegister = (e) => {
    e.preventDefault();
    setMensaje('');
    setShowTooltip(false);

    if (!nombre.trim() || !correo.trim() || !usuario.trim() || !password.trim()) {
      setMensaje('Por favor, completa todos los campos.');
      setShowTooltip(true);
      setTimeout(() => {
        setShowTooltip(false);
      }, 4000);
      return;
    }

    setMensaje('REGISTRO EXITOSO');
    setShowTooltip(true);
    
    setTimeout(() => {
      navigate('/login');
    }, 2000);
  };

  return (
    <div className='login-background'>
      <div className='register-wrapper-container'>
        
        <div className='side-character-container'>
          {showTooltip && (
            <div className='register-balloon-tooltip'>
              {mensaje}
            </div>
          )}
          <img 
            src={showTooltip ? registro2Img : registroImg} 
            alt="Personaje Registro" 
            className='login-main-logo'
          />
        </div>

        <div className='login-card'>
          <h2 className='login-title'>Crear cuenta</h2>
          
          <form onSubmit={handleRegister} className='login-form'>
            <label className='login-label'>Nombre completo</label>
            <input 
              type="text" 
              placeholder="Tu nombre" 
              value={nombre} 
              onChange={(e) => setNombre(e.target.value)}
              className='login-input'
            />

            <label className='login-label'>Correo electrónico</label>
            <input 
              type="email" 
              placeholder="correo@ejemplo.com" 
              value={correo} 
              onChange={(e) => setCorreo(e.target.value)}
              className='login-input'
            />

            <label className='login-label'>Nombre de usuario</label>
            <input 
              type="text" 
              placeholder="Usuario" 
              value={usuario} 
              onChange={(e) => setUsuario(e.target.value)}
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

            <label className='login-label'>Foto de perfil</label>
            <input 
              type="file" 
              accept="image/*"
              className='login-input'
              style={{ padding: '8px' }}
            />
            
            <button type="submit" className='login-button'>
              Registrarse
            </button>
          </form>

          <div style={{ textAlign: 'center', marginTop: '25px' }}>
            <span style={{ color: '#b0b5c1', fontSize: '14px' }}>¿Ya tienes cuenta? </span>
            <span 
              style={{ color: '#00e6b8', fontSize: '14px', cursor: 'pointer', fontWeight: 'bold' }}
              onClick={() => navigate('/login')}
            >
              Iniciar sesión
            </span>
          </div>
        </div>

      </div>
    </div>
  );
}

export default Registro;