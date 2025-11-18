import { useState, useEffect } from 'react';

function HotelsWithRooms() {
  const [hotels, setHotels] = useState([]);
  const [selectedHotel, setSelectedHotel] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    fetchHotelsWithRooms();
    // Auto-refresh every 10 seconds for real-time updates
    const interval = setInterval(fetchHotelsWithRooms, 10000);
    return () => clearInterval(interval);
  }, [selectedHotel]);

  const fetchHotelsWithRooms = async () => {
    try {
      const url = selectedHotel 
        ? `http://localhost:5000/api/hotels/with-rooms?hotelId=${selectedHotel}`
        : 'http://localhost:5000/api/hotels/with-rooms';
      
      const response = await fetch(url);
      const data = await response.json();
      
      if (data.success) {
        setHotels(data.data);
      } else {
        setError('Failed to load hotels');
      }
    } catch (err) {
      console.error('Error fetching hotels:', err);
      setError('Failed to connect to server');
    } finally {
      setLoading(false);
    }
  };

  const getRoomStatusColor = (status) => {
    switch (status) {
      case 'Available':
        return 'bg-green-100 text-green-800 border-green-300';
      case 'Booked':
        return 'bg-red-100 text-red-800 border-red-300';
      case 'Maintenance':
        return 'bg-yellow-100 text-yellow-800 border-yellow-300';
      default:
        return 'bg-gray-100 text-gray-800 border-gray-300';
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-100 flex items-center justify-center">
        <div className="text-center">
          <div className="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
          <p className="mt-4 text-gray-600">Loading hotels...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-100">
      {/* Header */}
      <div className="bg-white shadow">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <h1 className="text-3xl font-bold text-gray-900">Hotels & Rooms</h1>
          <p className="mt-1 text-sm text-gray-600">Real-time room availability and status</p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Filter */}
        <div className="mb-6 bg-white p-4 rounded-lg shadow">
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Filter by Hotel
          </label>
          <select
            value={selectedHotel || ''}
            onChange={(e) => setSelectedHotel(e.target.value || null)}
            className="w-full md:w-64 px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500"
          >
            <option value="">All Hotels</option>
            {hotels.map(hotel => (
              <option key={hotel.Hotel_ID} value={hotel.Hotel_ID}>
                {hotel.Hotel_Name}
              </option>
            ))}
          </select>
        </div>

        {error && (
          <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded mb-6">
            {error}
          </div>
        )}

        {/* Hotels with Rooms */}
        <div className="space-y-8">
          {hotels.map(hotel => (
            <div key={hotel.Hotel_ID} className="bg-white rounded-lg shadow-lg overflow-hidden">
              {/* Hotel Header */}
              <div className="bg-gradient-to-r from-blue-600 to-blue-700 px-6 py-4">
                <div className="flex justify-between items-center">
                  <div>
                    <h2 className="text-2xl font-bold text-white">{hotel.Hotel_Name}</h2>
                    <p className="text-blue-100 text-sm mt-1">
                      📍 {hotel.Location}
                    </p>
                  </div>
                  <div className="text-right">
                    <div className="flex items-center text-yellow-300">
                      <span className="text-2xl font-bold mr-1">{hotel.Rating}</span>
                      <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 20 20">
                        <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                      </svg>
                    </div>
                    <p className="text-blue-100 text-sm">Total Rooms: {hotel.rooms.length}</p>
                  </div>
                </div>
              </div>

              {/* Rooms Grid */}
              <div className="p-6">
                <h3 className="text-lg font-semibold mb-4 text-gray-800">Available Rooms</h3>
                
                {hotel.rooms.length === 0 ? (
                  <p className="text-gray-500 text-center py-8">No rooms found for this hotel</p>
                ) : (
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                    {hotel.rooms.map(room => (
                      <div
                        key={room.Room_ID}
                        className={`border-2 rounded-lg p-4 transition-all hover:shadow-md ${
                          room.Status === 'Available' 
                            ? 'border-green-200 bg-green-50' 
                            : room.Status === 'Booked'
                            ? 'border-red-200 bg-red-50'
                            : 'border-yellow-200 bg-yellow-50'
                        }`}
                      >
                        <div className="flex justify-between items-start mb-3">
                          <div>
                            <h4 className="text-lg font-bold text-gray-900">
                              Room {room.Room_No}
                            </h4>
                            <p className="text-sm text-gray-600">{room.Type}</p>
                          </div>
                          <span className={`px-3 py-1 rounded-full text-xs font-semibold border-2 ${getRoomStatusColor(room.Status)}`}>
                            {room.Status}
                          </span>
                        </div>

                        <div className="flex justify-between items-center">
                          <div>
                            <p className="text-2xl font-bold text-gray-900">
                              ₹{room.Price.toLocaleString()}
                            </p>
                            <p className="text-xs text-gray-500">per night</p>
                          </div>
                          
                          {room.Status === 'Available' ? (
                            <button className="bg-green-600 text-white px-4 py-2 rounded-md hover:bg-green-700 transition text-sm">
                              Book Now
                            </button>
                          ) : (
                            <button disabled className="bg-gray-400 text-white px-4 py-2 rounded-md cursor-not-allowed text-sm">
                              {room.Status}
                            </button>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>
                )}

                {/* Room Statistics */}
                <div className="mt-6 pt-6 border-t border-gray-200">
                  <div className="grid grid-cols-3 gap-4 text-center">
                    <div className="bg-green-50 p-3 rounded">
                      <p className="text-2xl font-bold text-green-600">
                        {hotel.rooms.filter(r => r.Status === 'Available').length}
                      </p>
                      <p className="text-xs text-gray-600">Available</p>
                    </div>
                    <div className="bg-red-50 p-3 rounded">
                      <p className="text-2xl font-bold text-red-600">
                        {hotel.rooms.filter(r => r.Status === 'Booked').length}
                      </p>
                      <p className="text-xs text-gray-600">Booked</p>
                    </div>
                    <div className="bg-yellow-50 p-3 rounded">
                      <p className="text-2xl font-bold text-yellow-600">
                        {hotel.rooms.filter(r => r.Status === 'Maintenance').length}
                      </p>
                      <p className="text-xs text-gray-600">Maintenance</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Auto-refresh indicator */}
        <div className="mt-6 text-center text-sm text-gray-500">
          <p>🔄 Auto-refreshing every 10 seconds for real-time updates</p>
        </div>
      </div>
    </div>
  );
}

export default HotelsWithRooms;
