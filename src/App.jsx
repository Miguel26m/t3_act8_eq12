import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { useState } from 'react';
import Login from './pages/Login';
import Sistema from './pages/Sistema';

function App() {
  // Estado global simulado para verificar si el usuario inició sesión
  const [user, setUser] = useState(() => {
    const savedUser = localStorage.getItem('loggedUser');
    return savedUser ? JSON.parse(savedUser) : null;
  });

  return (
    <BrowserRouter>
      <Routes>
        {/* Ruta pública del Login */}
        <Route 
          path="/login" 
          element={!user ? <Login onLoginSuccess={setUser} /> : <Navigate to="/sistema" />} 
        />

        {/* Ruta del Sistema (Temporalmente condicional) */}
        <Route 
          path="/sistema/*" 
          element={user ? <Sistema user={user} onLogout={setUser} /> : <Navigate to="/login" />} 
        />

        {/* Redirección por defecto */}
        <Route path="*" element={<Navigate to="/login" />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;