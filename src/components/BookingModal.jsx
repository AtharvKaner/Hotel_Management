import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

function BookingModal({ hotel, onClose, onConfirm }) {
  const navigate = useNavigate();
  const [step, setStep] = useState(1); // 1: Select Room, 2: Guest Details, 3: Confirmation
  const [rooms, setRooms] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [bookingSuccess, setBookingSuccess] = useState(false);
  const [bookingData, setBookingData] = useState(null);
  
  const [formData, setFormData] = useState({
    checkIn: '',
    checkOut: '',
    selectedRoom: null,
    guests: 1
  });

  // Fetch available rooms when dates change
  useEffect(() => {
    if (formData.checkIn && formData.checkOut && step === 1) {
      fetchAvailableRooms();
    }
  }, [formData.checkIn, formData.checkOut, step]);

  const fetchAvailableRooms = async () => {
    setLoading(true);
    setError('');
    try {
      const response = await fetch(
        `http://localhost:5000/api/bookings/rooms/${hotel.id}?checkIn=${formData.checkIn}&checkOut=${formData.checkOut}`
      );
      const data = await response.json();
      
      if (data.success) {
        setRooms(data.data);
      } else {
        setError('Failed to load rooms');
      }
    } catch (err) {
      console.error('Error fetching rooms:', err);
      setError('Failed to connect to server');
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const selectRoom = (room) => {
    setFormData({
      ...formData,
      selectedRoom: room
    });
    setStep(2);
  };

  const calculateNights = () => {
    if (formData.checkIn && formData.checkOut) {
      const checkIn = new Date(formData.checkIn);
      const checkOut = new Date(formData.checkOut);
      const nights = Math.ceil((checkOut - checkIn) / (1000 * 60 * 60 * 24));
      return nights > 0 ? nights : 0;
    }
    return 0;
  };

  const calculateTotal = () => {
    if (formData.selectedRoom) {
      return parseFloat(formData.selectedRoom.Price) * calculateNights();
    }
    return 0;
  };

  const handleConfirmBooking = async () => {
    try {
      const user = JSON.parse(localStorage.getItem('user') || '{}');
      
      if (!user.customerId) {
        setError('Please login to make a booking');
        setLoading(false);
        return;
      }

      setLoading(true);
      setError('');
      
      const response = await fetch('http://localhost:5000/api/bookings', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          roomId: formData.selectedRoom.Room_ID,
          customerId: user.customerId,
          checkIn: formData.checkIn,
          checkOut: formData.checkOut
        }),
      });

      const data = await response.json();
      setLoading(false);

      if (data.success) {
        console.log('Booking successful, setting bookingSuccess to true');
        setBookingSuccess(true);
        setBookingData(data.data);
        // Don't call onConfirm here - we'll handle it when user clicks a button in success modal
      } else {
        setError(data.message || 'Booking failed. Please try again.');
      }
    } catch (err) {
      console.error('Booking error:', err);
      setLoading(false);
      setError('Could not connect to server. Please try again.');
    }
  };

  // If booking successful, show success modal
  if (bookingSuccess) {
    console.log('Rendering success modal');
    return (
      <div className="fixed inset-0 bg-black/60 flex items-center justify-center z-50 p-4">
        <div className="bg-white rounded-lg shadow-xl max-w-sm w-full p-6">
          <div className="flex items-center justify-center w-16 h-16 mx-auto bg-green-100 rounded-full mb-4">
            <svg className="w-8 h-8 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
            </svg>
          </div>
          
          <h3 className="text-xl font-bold text-gray-900 text-center mb-2">
            Hotel Booked!
          </h3>
          
          <p className="text-gray-600 text-center mb-6 text-sm">
            Your booking has been confirmed successfully.
          </p>

          <div className="flex flex-col gap-2">
            <button
              onClick={() => {
                onClose();
                navigate('/my-bookings');
              }}
              className="w-full px-4 py-2.5 bg-blue-600 hover:bg-blue-700 text-white font-medium rounded-lg transition-colors"
            >
              View Booking Details
            </button>
            <button
              onClick={() => {
                onClose();
                navigate('/');
              }}
              className="w-full px-4 py-2.5 bg-gray-100 hover:bg-gray-200 text-gray-700 font-medium rounded-lg transition-colors"
            >
              Return to Home
            </button>
          </div>
        </div>
      </div>
    );
  }

  // Get today's date in YYYY-MM-DD format
  const today = new Date().toISOString().split('T')[0];

  // Group rooms by type
  const groupedRooms = rooms.reduce((acc, room) => {
    if (!acc[room.Type]) {
      acc[room.Type] = [];
    }
    acc[room.Type].push(room);
    return acc;
  }, {});

  return (
    <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-xl shadow-2xl max-w-4xl w-full max-h-[90vh] overflow-y-auto">
        {/* Header */}
        <div className="sticky top-0 bg-blue-600 px-6 py-4 flex justify-between items-center rounded-t-xl">
          <div>
            <h2 className="text-2xl font-bold text-white">Book Your Stay</h2>
            <p className="text-blue-100 text-sm">{hotel.name}</p>
          </div>
          <button
            onClick={onClose}
            className="text-white hover:bg-white/20 rounded-full p-2 transition"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        {/* Progress Steps */}
        <div className="bg-gray-50 px-6 py-4 border-b">
          <div className="flex items-center justify-center space-x-4">
            <div className={`flex items-center ${step >= 1 ? 'text-blue-600' : 'text-gray-400'}`}>
              <div className={`w-8 h-8 rounded-full flex items-center justify-center ${step >= 1 ? 'bg-blue-600 text-white' : 'bg-gray-300'}`}>
                1
              </div>
              <span className="ml-2 font-medium">Select Room</span>
            </div>
            <div className="w-16 h-0.5 bg-gray-300"></div>
            <div className={`flex items-center ${step >= 2 ? 'text-blue-600' : 'text-gray-400'}`}>
              <div className={`w-8 h-8 rounded-full flex items-center justify-center ${step >= 2 ? 'bg-blue-600 text-white' : 'bg-gray-300'}`}>
                2
              </div>
              <span className="ml-2 font-medium">Confirm</span>
            </div>
          </div>
        </div>

        {/* Content */}
        <div className="p-6">
          {/* Step 1: Select Room */}
          {step === 1 && (
            <div className="space-y-6">
              {/* Date Selection */}
              <div className="bg-blue-50 p-4 rounded-lg">
                <h3 className="text-lg font-semibold mb-4">Select Your Dates</h3>
                <div className="grid md:grid-cols-3 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Check-in Date
                    </label>
                    <input
                      type="date"
                      name="checkIn"
                      value={formData.checkIn}
                      onChange={handleChange}
                      min={today}
                      required
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Check-out Date
                    </label>
                    <input
                      type="date"
                      name="checkOut"
                      value={formData.checkOut}
                      onChange={handleChange}
                      min={formData.checkIn || today}
                      required
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Guests
                    </label>
                    <select
                      name="guests"
                      value={formData.guests}
                      onChange={handleChange}
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500"
                    >
                      {[1, 2, 3, 4].map(num => (
                        <option key={num} value={num}>{num} {num === 1 ? 'Guest' : 'Guests'}</option>
                      ))}
                    </select>
                  </div>
                </div>
                {calculateNights() > 0 && (
                  <div className="mt-4 text-center text-sm text-gray-600">
                    <span className="font-semibold">{calculateNights()}</span> night{calculateNights() !== 1 ? 's' : ''}
                  </div>
                )}
              </div>

              {/* Available Rooms */}
              {formData.checkIn && formData.checkOut ? (
                <div>
                  <h3 className="text-lg font-semibold mb-4">Available Rooms</h3>
                  
                  {error && (
                    <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded mb-4">
                      {error}
                    </div>
                  )}

                  {loading ? (
                    <div className="text-center py-8">
                      <div className="inline-block animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
                      <p className="mt-2 text-gray-600">Loading available rooms...</p>
                    </div>
                  ) : rooms.length === 0 ? (
                    <div className="text-center py-8 text-gray-500">
                      No rooms available for selected dates
                    </div>
                  ) : (
                    <div className="space-y-6">
                      {Object.entries(groupedRooms).map(([type, typeRooms]) => (
                        <div key={type} className="border rounded-lg p-4">
                          <h4 className="text-xl font-semibold mb-3 text-gray-800">{type}</h4>
                          <div className="grid md:grid-cols-2 gap-4">
                            {typeRooms.map((room) => (
                              <div
                                key={room.Room_ID}
                                className="border border-gray-200 rounded-lg p-4 hover:border-blue-500 hover:shadow-md transition cursor-pointer"
                                onClick={() => selectRoom(room)}
                              >
                                <div className="flex justify-between items-start mb-2">
                                  <div>
                                    <div className="font-semibold text-gray-900">Room {room.Room_No}</div>
                                    <div className="text-sm text-gray-600">{room.Type}</div>
                                  </div>
                                  <span className={`px-2 py-1 rounded text-xs font-medium ${
                                    room.Status === 'Available' ? 'bg-green-100 text-green-800' : 'bg-gray-100 text-gray-800'
                                  }`}>
                                    {room.Status}
                                  </span>
                                </div>
                                <div className="mt-3 flex justify-between items-center">
                                  <div>
                                    <div className="text-2xl font-bold text-blue-600">₹{parseFloat(room.Price).toLocaleString()}</div>
                                    <div className="text-xs text-gray-500">per night</div>
                                  </div>
                                  <button className="bg-blue-600 text-white px-4 py-2 rounded-md hover:bg-blue-700 transition">
                                    Select
                                  </button>
                                </div>
                                {calculateNights() > 0 && (
                                  <div className="mt-2 pt-2 border-t text-sm text-gray-600">
                                    Total: <span className="font-semibold text-gray-900">₹{(parseFloat(room.Price) * calculateNights()).toLocaleString()}</span>
                                  </div>
                                )}
                              </div>
                            ))}
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              ) : (
                <div className="text-center py-8 text-gray-500">
                  Please select check-in and check-out dates to view available rooms
                </div>
              )}
            </div>
          )}

          {/* Step 2: Confirmation */}
          {step === 2 && formData.selectedRoom && (
            <div className="space-y-6">
              <div className="bg-blue-50 p-6 rounded-lg">
                <h3 className="text-xl font-semibold mb-4">Booking Summary</h3>
                
                <div className="space-y-3">
                  <div className="flex justify-between">
                    <span className="text-gray-600">Hotel:</span>
                    <span className="font-semibold">{hotel.name}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Room Type:</span>
                    <span className="font-semibold">{formData.selectedRoom.Type}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Room Number:</span>
                    <span className="font-semibold">{formData.selectedRoom.Room_No}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Check-in:</span>
                    <span className="font-semibold">{new Date(formData.checkIn).toLocaleDateString()}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Check-out:</span>
                    <span className="font-semibold">{new Date(formData.checkOut).toLocaleDateString()}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Nights:</span>
                    <span className="font-semibold">{calculateNights()}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Guests:</span>
                    <span className="font-semibold">{formData.guests}</span>
                  </div>
                  <div className="flex justify-between pt-3 border-t-2 border-blue-200">
                    <span className="text-lg font-semibold text-gray-800">Total Amount:</span>
                    <span className="text-2xl font-bold text-blue-600">₹{calculateTotal().toLocaleString()}</span>
                  </div>
                </div>
              </div>

              {error && (
                <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded">
                  {error}
                </div>
              )}

              <div className="flex space-x-4">
                <button
                  onClick={() => {
                    setStep(1);
                    setError('');
                  }}
                  disabled={loading}
                  className="flex-1 px-6 py-3 border border-gray-300 rounded-md hover:bg-gray-50 transition disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  Back
                </button>
                <button
                  onClick={handleConfirmBooking}
                  disabled={loading}
                  className="flex-1 px-6 py-3 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition disabled:bg-blue-400 disabled:cursor-not-allowed flex items-center justify-center gap-2"
                >
                  {loading && (
                    <svg className="animate-spin h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                    </svg>
                  )}
                  {loading ? 'Processing...' : 'Confirm Booking'}
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default BookingModal;
