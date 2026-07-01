import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { apiFetch, clearAuthToken, getAuthToken } from '../api';

function MyBookings() {
  const [bookings, setBookings] = useState<any[]>([]);
  const navigate = useNavigate();

  useEffect(() => {
    const token = getAuthToken();
    if (!token) {
      navigate('/login');
      return;
    }

    const fetchBookings = async () => {
      const storedIds = JSON.parse(localStorage.getItem('my_bookings') || '[]');
      const results = [];
      for (const id of storedIds) {
        try {
          const res = await apiFetch(`/flights/book/${id}`);
          if (res.ok) {
            const data = await res.json();
            results.push(data);
          }
        } catch (error) {
          console.error('Error fetching booking', id, error);
        }
      }
      setBookings(results);
    };

    fetchBookings();
  }, [navigate]);

  return (
    <div className="p-8 bg-gray-50 min-h-screen">
      <div className="flex justify-between items-center mb-8 bg-white p-4 shadow-sm rounded">
        <h1 className="text-3xl font-bold text-blue-700">Mis Reservas</h1>
        <div>
          <button onClick={() => navigate('/flights')} className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600 font-bold mr-4">
            Volver a Búsqueda
          </button>
          <button onClick={() => { clearAuthToken(); navigate('/login'); }} className="bg-red-500 text-white px-4 py-2 rounded hover:bg-red-600 font-bold">
            Cerrar Sesión
          </button>
        </div>
      </div>
      <div className="bg-white rounded-lg shadow-md overflow-hidden p-6">
        {bookings.length === 0 ? (
          <p className="text-gray-500 text-center">No tienes reservas guardadas.</p>
        ) : (
          <ul className="divide-y divide-gray-200">
            {bookings.map((b, index) => {
              const flight = b.flight || b; // Adjusting in case the backend returns flight details directly or nested
              return (
                <li key={b.id || index} className="py-4">
                  <p><strong>Reserva ID:</strong> {b.id}</p>
                  <p><strong>Aerolínea:</strong> {flight.airlineName}</p>
                  <p><strong>Vuelo:</strong> {flight.flightNumber}</p>
                  <p><strong>Salida:</strong> {flight.estDepartureTime ? new Date(flight.estDepartureTime).toLocaleString() : ''}</p>
                </li>
              );
            })}
          </ul>
        )}
      </div>
    </div>
  );
}

export default MyBookings;
