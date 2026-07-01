import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { apiFetch, readApiError } from '../api';

function Register() {
  const [email, setEmail] = useState('');
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const navigate = useNavigate();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault(); 
    setError('');
    setSuccess('');

    if (!email || !firstName || !lastName || !password) {
      setError('Completa todos los campos antes de registrarte.');
      return;
    }
    
    try {
      const response = await apiFetch('/users/register', {
        method: 'POST',
        body: JSON.stringify({ email, firstName, lastName, password })
      });

      if (!response.ok) {
        throw new Error(await readApiError(response));
      }

      setSuccess('Registro exitoso. Ahora puedes iniciar sesión.');
      setTimeout(() => navigate('/login'), 900);
      
    } catch (error: any) {
      setError(error.message);
    }
  };

  return (
    <div className="flex justify-center items-center min-h-screen bg-gray-100 px-4">
      <form onSubmit={handleSubmit} className="bg-white p-8 rounded-lg shadow-md w-full max-w-md">
        <h2 className="text-2xl font-bold mb-6 text-center">Registro Fly Away</h2>
        {error && <p className="mb-4 rounded bg-red-50 px-3 py-2 text-sm text-red-700">{error}</p>}
        {success && <p className="mb-4 rounded bg-green-50 px-3 py-2 text-sm text-green-700">{success}</p>}
        
        <input 
          type="email" 
          placeholder="Correo electrónico" 
          className="w-full mb-4 p-2 border rounded"
          onChange={(e) => setEmail(e.target.value)}
          required
        />
        <input 
          type="text" 
          placeholder="Nombre (Mayúscula inicial)" 
          className="w-full mb-4 p-2 border rounded"
          onChange={(e) => setFirstName(e.target.value)}
          required
        />
        <input 
          type="text" 
          placeholder="Apellido (Mayúscula inicial)" 
          className="w-full mb-4 p-2 border rounded"
          onChange={(e) => setLastName(e.target.value)}
          required
        />
        <input 
          type="password" 
          placeholder="Contraseña" 
          className="w-full mb-6 p-2 border rounded"
          onChange={(e) => setPassword(e.target.value)}
          required
        />
        
        <button type="submit" className="w-full bg-blue-600 text-white p-2 rounded hover:bg-blue-700 font-bold">
          Registrarme
        </button>
        <p className="mt-4 text-center text-sm">
          ¿Ya tienes cuenta? <a href="/login" className="text-blue-600 hover:underline">Inicia sesión</a>
        </p>
      </form>
    </div>
  );
}

export default Register;
