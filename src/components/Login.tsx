import { useState } from 'react';
import { useNavigate } from 'react-router-dom';

function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const navigate = useNavigate();

  // Ejemplo para Login.tsx
  const handleSubmit = async (e: React.FormEvent) => {
  e.preventDefault();
  try {
    const response = await fetch('http://localhost:8080/auth/login', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email, password })
    });
    
    if (!response.ok) {
      const errData = await response.json().catch(() => null);
      throw new Error(errData?.message || errData?.error || 'Credenciales inválidas');
    }
    
    const data = await response.json();
    localStorage.setItem('jwt_token', data.token); // Guardas el pase de entrada
    alert('¡Bienvenido!');
    navigate('/flights'); // Te lleva a la pantalla de vuelos
  } catch (error) {
    alert(error);
  }
};

  return (
    <div className="flex justify-center items-center h-screen bg-gray-100">
      <form onSubmit={handleSubmit} className="bg-white p-8 rounded-lg shadow-md w-96">
        <h2 className="text-2xl font-bold mb-6 text-center">Iniciar Sesión</h2>
        
        <input 
          type="email" 
          placeholder="Correo electrónico" 
          className="w-full mb-4 p-2 border rounded"
          onChange={(e) => setEmail(e.target.value)}
          required
        />
        <input 
          type="password" 
          placeholder="Contraseña" 
          className="w-full mb-6 p-2 border rounded"
          onChange={(e) => setPassword(e.target.value)}
          required
        />
        
        <button type="submit" className="w-full bg-green-600 text-white p-2 rounded hover:bg-green-700 font-bold">
          Ingresar
        </button>
        
        <p className="mt-4 text-center text-sm">
          ¿No tienes cuenta? <a href="/register" className="text-blue-600 hover:underline">Regístrate aquí</a>
        </p>
      </form>
    </div>
  );
}

export default Login;