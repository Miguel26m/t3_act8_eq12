import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { useState } from 'react';
import Login from './pages/Login';
import Inicio from './pages/Inicio';
import Registro from './pages/Registro';
import Layout from './pages/Layout'; // 1. CAMBIADO: Importamos Layout en lugar de Inicio

function App() {
  const [user, setUser] = useState(() => {
    const savedUser = localStorage.getItem('loggedUser');
    return savedUser ? JSON.parse(savedUser) : null;
  });

  return (
    <BrowserRouter>
      <Routes>
        <Route 
          path="/login" 
          element={!user ? <Login onLoginSuccess={setUser} /> : <Navigate to="/inicio" />} 
        />
        <Route 
          path="/registro" 
          element={!user ? <Registro /> : <Navigate to="/inicio" />} 
        />

        {/* Ruta del Sistema */}
        <Route 
          path="/inicio/*" 
          /* 2. CAMBIADO: Aquí renderizamos <Layout /> pasándole el usuario y la función de salida */
          element={user ? <Layout user={user} onLogout={setUser} /> : <Navigate to="/login" />} 
        />
        <Route path="*" element={<Navigate to="/login" />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;