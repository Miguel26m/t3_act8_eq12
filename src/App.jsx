import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { useState } from 'react';
import Login from './pages/Login';
import Inicio from './pages/Inicio';
import Registro from './pages/Registro';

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
        <Route 
          path="/inicio/*" 
          element={user ? <Inicio user={user} onLogout={setUser} /> : <Navigate to="/login" />} 
        />
        <Route path="*" element={<Navigate to="/login" />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;