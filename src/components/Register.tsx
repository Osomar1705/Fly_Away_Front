import { useState } from 'react';
import { useNavigate } from 'react-router-dom';

function Register() {
  const [email, setEmail] = useState('');
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [password, setPassword] = useState('');
  const navigate = useNavigate();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault(); 
    
    try {
      const response = await fetch('http://localhost:8080/users/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, firstName, lastName, password })
      });

      if (!response.ok) {
        const errData = await response.json().catch(() => null);
        throw new Error(errData?.message || errData?.error || 'Error en el registro. Revisa tus datos.');
      }

      alert('¡Registro exitoso!');
      navigate('/login'); 
      
    } catch (error: any) {
      alert(error.message);
    }
  };

  return (
    <div className="flex justify-center items-center h-screen bg-gray-100">
      <form onSubmit={handleSubmit} className="bg-white p-8 rounded-lg shadow-md w-96">
        <h2 className="text-2xl font-bold mb-6 text-center">Registro Fly Away</h2>
        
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
      </form>
    </div>
  );
}

export default Register;