const BASE_URL = 'https://dummyjson.com';

export const loginUser = async (username, password) => {
  const response = await fetch(`${BASE_URL}/auth/login`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ username, password })
  });

  if (!response.ok) {
    const errorData = await response.json();
    throw new Error(errorData.message || 'Correo o contraseña incorrectos');
  }

  return response.json(); // Retorna los datos del usuario si todo sale bien
};