import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

interface Flight {
  id: number;
  airlineName: string;
  flightNumber: string;
  estDepartureTime: string;
  estArrivalTime: string;
  availableSeats: number;
}

function FlightSearch() {
  const [airline, setAirline] = useState('');
  const [flightNumber, setFlightNumber] = useState('');
  const [startDate, setStartDate] = useState('');
  const [endDate, setEndDate] = useState('');
  const [flights, setFlights] = useState<Flight[]>([]);
  const [userName, setUserName] = useState('');
  const navigate = useNavigate();

  useEffect(() => {
    const token = localStorage.getItem('jwt_token');
    if (token) {
      fetch('http://localhost:8080/users/current', {
        headers: { 'Authorization': `Bearer ${token}` }
      })
      .then(res => res.json())
      .then(data => setUserName(data.firstName || data.name || ''))
      .catch(() => {});
    }
  }, []);

  const handleSearch = async (e: React.FormEvent) => {
    e.preventDefault();
    
    try {
      const query = new URLSearchParams();
      if (airline) query.append('airlineName', airline);
      if (flightNumber) query.append('flightNumber', flightNumber);
      if (startDate) query.append('startDate', startDate);
      if (endDate) query.append('endDate', endDate);

      const response = await fetch(`http://localhost:8080/flights/search?${query.toString()}`);
      
      if (!response.ok) throw new Error('Error al buscar vuelos');
      
      const data = await response.json();
      setFlights(data.items || []); 
    } catch (error: any) {
      alert(error.message);
    }
  };

  const handleBook = async (flightId: number) => {
    const token = localStorage.getItem('jwt_token');
    
    if (!token) {
      alert('Debes iniciar sesión para reservar un vuelo.');
      navigate('/login');
      return;
    }

    try {
      const response = await fetch('http://localhost:8080/flights/book', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify({ flightId })
      });

      if (!response.ok) {
        const errData = await response.json().catch(() => null);
        throw new Error(errData?.message || errData?.error || 'No se pudo realizar la reserva. Verifica disponibilidad o cruces.');
      }

      const data = await response.json();
      
      const stored = JSON.parse(localStorage.getItem('my_bookings') || '[]');
      stored.push(data.id);
      localStorage.setItem('my_bookings', JSON.stringify(stored));

      alert(`¡Reserva exitosa! Tu ID de reserva es: ${data.id}`);
      
      // Refrescar lista
      document.getElementById('btn-buscar')?.click();

    } catch (error: any) {
      alert(error.message);
    }
  };

  const handleLogout = () => {
    localStorage.removeItem('jwt_token');
    navigate('/login');
  };

  return (
    <div className="p-8 bg-gray-50 min-h-screen">
      <div className="flex justify-between items-center mb-8 bg-white p-4 shadow-sm rounded">
        <h1 className="text-3xl font-bold text-blue-700">Fly Away - Vuelos {userName && <span className="text-gray-500 text-xl">- Hola, {userName}</span>}</h1>
        <div>
          <button 
            onClick={() => navigate('/my-bookings')}
            className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600 font-bold mr-4"
          >
            Mis Reservas
          </button>
          <button 
            onClick={handleLogout}
            className="bg-red-500 text-white px-4 py-2 rounded hover:bg-red-600 font-bold"
          >
            Cerrar Sesión
          </button>
        </div>
      </div>

      <form onSubmit={handleSearch} className="bg-white p-6 rounded-lg shadow-md mb-8 flex flex-wrap gap-4 items-end">
        <div className="flex-1">
          <label className="block text-gray-700 mb-2 font-bold">Aerolínea</label>
          <input 
            type="text" 
            placeholder="Ej. LATAM" 
            className="w-full p-2 border rounded"
            value={airline}
            onChange={(e) => setAirline(e.target.value)}
          />
        </div>
        <div className="flex-1">
          <label className="block text-gray-700 mb-2 font-bold">Número de Vuelo</label>
          <input 
            type="text" 
            placeholder="Ej. LA123" 
            className="w-full p-2 border rounded"
            value={flightNumber}
            onChange={(e) => setFlightNumber(e.target.value)}
          />
        </div>
        <div className="flex-1 min-w-[150px]">
          <label className="block text-gray-700 mb-2 font-bold">Fecha Inicio</label>
          <input 
            type="date" 
            className="w-full p-2 border rounded"
            value={startDate}
            onChange={(e) => setStartDate(e.target.value)}
          />
        </div>
        <div className="flex-1 min-w-[150px]">
          <label className="block text-gray-700 mb-2 font-bold">Fecha Fin</label>
          <input 
            type="date" 
            className="w-full p-2 border rounded"
            value={endDate}
            onChange={(e) => setEndDate(e.target.value)}
          />
        </div>
        <button id="btn-buscar" type="submit" className="bg-blue-600 text-white px-6 py-2 rounded hover:bg-blue-700 font-bold h-[42px]">
          Buscar
        </button>
      </form>

      <div className="bg-white rounded-lg shadow-md overflow-hidden">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-gray-200">
              <th className="p-4 border-b">Aerolínea</th>
              <th className="p-4 border-b">Vuelo</th>
              <th className="p-4 border-b">Salida</th>
              <th className="p-4 border-b">Llegada</th>
              <th className="p-4 border-b">Asientos</th>
              <th className="p-4 border-b">Acción</th>
            </tr>
          </thead>
          <tbody>
            {flights.length === 0 ? (
              <tr>
                <td colSpan={5} className="p-4 text-center text-gray-500">Haz clic en Buscar para ver los vuelos.</td>
              </tr>
            ) : (
              flights.map((flight) => (
                <tr key={flight.id} className="hover:bg-gray-50">
                  <td className="p-4 border-b">{flight.airlineName}</td>
                  <td className="p-4 border-b font-semibold">{flight.flightNumber}</td>
                  <td className="p-4 border-b">{new Date(flight.estDepartureTime).toLocaleString()}</td>
                  <td className="p-4 border-b">{new Date(flight.estArrivalTime).toLocaleString()}</td>
                  <td className="p-4 border-b font-bold text-center">{flight.availableSeats}</td>
                  <td className="p-4 border-b">
                    <button 
                      onClick={() => handleBook(flight.id)}
                      className="bg-green-500 text-white px-3 py-1 rounded hover:bg-green-600 font-bold disabled:bg-gray-400"
                      disabled={flight.availableSeats === 0}
                    >
                      Reservar
                    </button>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default FlightSearch;