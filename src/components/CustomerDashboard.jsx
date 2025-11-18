import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

function CustomerDashboard() {
  const navigate = useNavigate();
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [user, setUser] = useState(null);
  const [showCancelModal, setShowCancelModal] = useState(false);
  const [showSuccessModal, setShowSuccessModal] = useState(false);
  const [selectedBookingId, setSelectedBookingId] = useState(null);
  const [filterStatus, setFilterStatus] = useState('all'); // 'all', 'confirmed', 'cancelled'

  useEffect(() => {
    // Get logged-in user from localStorage
    const userData = JSON.parse(localStorage.getItem('user') || '{}');
    
    if (!userData.customerId) {
      // Not logged in, redirect to login
      navigate('/login');
      return;
    }
    
    setUser(userData);
    fetchBookings(userData.customerId);
  }, [navigate]);

  const fetchBookings = async (customerId) => {
    setLoading(true);
    try {
      const response = await fetch(`http://localhost:5000/api/bookings/customer/${customerId}`);
      const data = await response.json();
      
      if (data.success) {
        setBookings(data.data);
      } else {
        setError(data.message || 'Failed to load bookings');
      }
    } catch (err) {
      console.error('Error fetching bookings:', err);
      setError('Failed to connect to server');
    } finally {
      setLoading(false);
    }
  };

  const handleCancelBooking = (bookingId) => {
    setSelectedBookingId(bookingId);
    setShowCancelModal(true);
  };

  const confirmCancellation = async () => {
    setShowCancelModal(false);

    try {
      const response = await fetch(`http://localhost:5000/api/bookings/${selectedBookingId}`, {
        method: 'DELETE',
        headers: {
          'Content-Type': 'application/json',
        },
      });

      const data = await response.json();

      if (data.success) {
        setShowSuccessModal(true);
        // Refresh bookings list
        fetchBookings(user.customerId);
      } else {
        setError(data.message || 'Failed to cancel booking');
      }
    } catch (err) {
      console.error('Error cancelling booking:', err);
      setError('Failed to connect to server');
    }
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'Confirmed':
        return 'bg-green-100 text-green-800 border-2 border-green-300';
      case 'Checked-In':
        return 'bg-blue-100 text-blue-800 border-2 border-blue-300';
      case 'Checked-Out':
        return 'bg-gray-100 text-gray-800 border-2 border-gray-300';
      case 'Cancelled':
        return 'bg-red-100 text-red-800 border-2 border-red-300';
      default:
        return 'bg-gray-100 text-gray-800 border-2 border-gray-300';
    }
  };

  const getCardBorderColor = (status) => {
    switch (status) {
      case 'Confirmed':
        return 'border-l-green-500';
      case 'Checked-In':
        return 'border-l-blue-500';
      case 'Checked-Out':
        return 'border-l-gray-400';
      case 'Cancelled':
        return 'border-l-red-500';
      default:
        return 'border-l-gray-400';
    }
  };

  const getStatusIcon = (status) => {
    switch (status) {
      case 'Confirmed':
        return (
          <svg className="w-5 h-5 text-green-600" fill="currentColor" viewBox="0 0 20 20">
            <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
          </svg>
        );
      case 'Checked-In':
        return (
          <svg className="w-5 h-5 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
        );
      case 'Checked-Out':
        return (
          <svg className="w-5 h-5 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
          </svg>
        );
      case 'Cancelled':
        return (
          <svg className="w-5 h-5 text-red-600" fill="currentColor" viewBox="0 0 20 20">
            <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clipRule="evenodd" />
          </svg>
        );
      default:
        return null;
    }
  };

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    });
  };

  const calculateNights = (checkIn, checkOut) => {
    const start = new Date(checkIn);
    const end = new Date(checkOut);
    const nights = Math.ceil((end - start) / (1000 * 60 * 60 * 24));
    return nights > 0 ? nights : 0;
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto"></div>
          <p className="mt-4 text-gray-600">Loading your bookings...</p>
        </div>
      </div>
    );
  }

  return (
    <>
      {/* Cancel Confirmation Modal */}
      {showCancelModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-50 p-4">
          <div className="bg-white rounded-xl shadow-2xl max-w-md w-full p-6 transform transition-all">
            <div className="flex items-center justify-center w-16 h-16 mx-auto bg-red-100 rounded-full mb-4">
              <svg className="w-8 h-8 text-red-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
              </svg>
            </div>
            
            <h3 className="text-xl font-bold text-gray-900 text-center mb-2">
              Cancel Booking?
            </h3>
            
            <p className="text-gray-600 text-center mb-6">
              Are you sure you want to cancel this booking? This action cannot be undone. The room will be released and available for other guests.
            </p>

            <div className="flex gap-3">
              <button
                onClick={() => setShowCancelModal(false)}
                className="flex-1 px-4 py-3 bg-gray-100 hover:bg-gray-200 text-gray-700 font-semibold rounded-lg transition-colors"
              >
                No, Keep It
              </button>
              <button
                onClick={confirmCancellation}
                className="flex-1 px-4 py-3 bg-red-600 hover:bg-red-700 text-white font-semibold rounded-lg transition-colors"
              >
                Yes, Cancel
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Success Modal */}
      {showSuccessModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-50 p-4">
          <div className="bg-white rounded-xl shadow-2xl max-w-md w-full p-6 transform transition-all">
            <div className="flex items-center justify-center w-16 h-16 mx-auto bg-green-100 rounded-full mb-4">
              <svg className="w-8 h-8 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
              </svg>
            </div>
            
            <h3 className="text-xl font-bold text-gray-900 text-center mb-2">
              Booking Cancelled Successfully!
            </h3>
            
            <p className="text-gray-600 text-center mb-6">
              Your booking has been cancelled. The room is now available for other guests.
            </p>

            <div className="flex flex-col gap-3">
              <button
                onClick={() => {
                  setShowSuccessModal(false);
                  navigate('/');
                }}
                className="w-full px-4 py-3 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-lg transition-colors flex items-center justify-center gap-2"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
                </svg>
                Return to Home Page
              </button>
              <button
                onClick={() => setShowSuccessModal(false)}
                className="w-full px-4 py-3 bg-gray-100 hover:bg-gray-200 text-gray-700 font-semibold rounded-lg transition-colors"
              >
                Stay on My Bookings
              </button>
            </div>
          </div>
        </div>
      )}

      <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-8">
          <div className="flex justify-between items-center">
            <div>
              <h1 className="text-3xl font-bold text-gray-900">My Bookings</h1>
              <p className="mt-2 text-gray-600">
                Welcome back, {user?.username || 'Guest'}!
              </p>
            </div>
            <button
              onClick={() => navigate('/')}
              className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition"
            >
              Book New Hotel
            </button>
          </div>
        </div>

        {/* Filter Buttons */}
        <div className="mb-6 flex gap-3">
          <button
            onClick={() => setFilterStatus('all')}
            className={`px-6 py-3 rounded-lg font-semibold transition-all ${
              filterStatus === 'all'
                ? 'bg-blue-600 text-white shadow-lg scale-105'
                : 'bg-white text-gray-700 hover:bg-gray-50 border border-gray-300'
            }`}
          >
            <span className="flex items-center gap-2">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 10h16M4 14h16M4 18h16" />
              </svg>
              All Bookings
              <span className="ml-1 px-2 py-0.5 bg-opacity-20 bg-white rounded-full text-sm">
                {bookings.length}
              </span>
            </span>
          </button>
          
          <button
            onClick={() => setFilterStatus('confirmed')}
            className={`px-6 py-3 rounded-lg font-semibold transition-all ${
              filterStatus === 'confirmed'
                ? 'bg-green-600 text-white shadow-lg scale-105'
                : 'bg-white text-gray-700 hover:bg-gray-50 border border-gray-300'
            }`}
          >
            <span className="flex items-center gap-2">
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
              </svg>
              Confirmed Bookings
              <span className="ml-1 px-2 py-0.5 bg-opacity-20 bg-white rounded-full text-sm">
                {bookings.filter(b => b.Status === 'Confirmed').length}
              </span>
            </span>
          </button>
          
          <button
            onClick={() => setFilterStatus('cancelled')}
            className={`px-6 py-3 rounded-lg font-semibold transition-all ${
              filterStatus === 'cancelled'
                ? 'bg-red-600 text-white shadow-lg scale-105'
                : 'bg-white text-gray-700 hover:bg-gray-50 border border-gray-300'
            }`}
          >
            <span className="flex items-center gap-2">
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clipRule="evenodd" />
              </svg>
              Cancelled Rooms
              <span className="ml-1 px-2 py-0.5 bg-opacity-20 bg-white rounded-full text-sm">
                {bookings.filter(b => b.Status === 'Cancelled').length}
              </span>
            </span>
          </button>
        </div>

        {/* Error Message */}
        {error && (
          <div className="mb-6 bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded">
            {error}
          </div>
        )}

        {/* Bookings List */}
        {bookings.length === 0 ? (
          <div className="text-center py-16 bg-white rounded-lg shadow">
            <div className="mb-6">
              <svg className="mx-auto h-16 w-16 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
              </svg>
            </div>
            <h3 className="text-xl font-semibold text-gray-900 mb-2">No Bookings Yet</h3>
            <p className="text-gray-600 mb-6">You have no active bookings.</p>
            <button
              onClick={() => navigate('/')}
              className="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition"
            >
              Browse Hotels
            </button>
          </div>
        ) : (
          <>
            {(() => {
              const filteredBookings = bookings
                .filter(booking => {
                  if (filterStatus === 'confirmed') return booking.Status === 'Confirmed';
                  if (filterStatus === 'cancelled') return booking.Status === 'Cancelled';
                  return true; // 'all'
                })
                .sort((a, b) => {
                  // Sort confirmed bookings before cancelled
                  if (a.Status === 'Confirmed' && b.Status === 'Cancelled') return -1;
                  if (a.Status === 'Cancelled' && b.Status === 'Confirmed') return 1;
                  // Within same status, sort by booking date (newest first)
                  return b.Booking_ID - a.Booking_ID;
                });

              if (filteredBookings.length === 0) {
                return (
                  <div className="text-center py-16 bg-white rounded-lg shadow">
                    <div className="mb-6">
                      <svg className="mx-auto h-16 w-16 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
                      </svg>
                    </div>
                    <h3 className="text-xl font-semibold text-gray-900 mb-2">
                      No {filterStatus === 'confirmed' ? 'Confirmed' : filterStatus === 'cancelled' ? 'Cancelled' : ''} Bookings
                    </h3>
                    <p className="text-gray-600 mb-6">
                      {filterStatus === 'confirmed' && "You don't have any confirmed bookings at the moment."}
                      {filterStatus === 'cancelled' && "You don't have any cancelled bookings."}
                    </p>
                  </div>
                );
              }

              return (
                <div className="space-y-6">
                  {filteredBookings.map((booking) => (
              <div 
                key={booking.Booking_ID} 
                className={`bg-white rounded-lg shadow-md overflow-hidden hover:shadow-xl transition-all duration-300 border-l-8 ${getCardBorderColor(booking.Status)} ${booking.Status === 'Cancelled' ? 'opacity-75' : ''}`}
              >
                <div className="p-6">
                  {/* Status Banner for Cancelled Bookings */}
                  {booking.Status === 'Cancelled' && (
                    <div className="mb-4 bg-red-50 border-l-4 border-red-500 p-4 rounded-r-lg">
                      <div className="flex items-center gap-3">
                        <svg className="w-6 h-6 text-red-500" fill="currentColor" viewBox="0 0 20 20">
                          <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clipRule="evenodd" />
                        </svg>
                        <div>
                          <p className="text-red-800 font-bold text-lg">This Booking Has Been Cancelled</p>
                          <p className="text-red-600 text-sm mt-1">The room is now available for other guests</p>
                        </div>
                      </div>
                    </div>
                  )}

                  {/* Status Banner for Confirmed Bookings */}
                  {booking.Status === 'Confirmed' && (
                    <div className="mb-4 bg-green-50 border-l-4 border-green-500 p-4 rounded-r-lg">
                      <div className="flex items-center gap-3">
                        <svg className="w-6 h-6 text-green-500" fill="currentColor" viewBox="0 0 20 20">
                          <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                        </svg>
                        <div>
                          <p className="text-green-800 font-bold text-lg">✓ Booking Confirmed - Room Reserved</p>
                          <p className="text-green-600 text-sm mt-1">Your room is successfully booked and reserved for your stay</p>
                        </div>
                      </div>
                    </div>
                  )}

                  {/* Hotel Header with prominent name */}
                  <div className="flex justify-between items-start mb-4 pb-4 border-b border-gray-200">
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-2">
                        <svg className="w-6 h-6 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
                        </svg>
                        <h3 className="text-2xl font-bold text-gray-900">{booking.Hotel_Name}</h3>
                      </div>
                      <p className="text-gray-600 text-sm ml-8 flex items-center">
                        <svg className="w-4 h-4 mr-1 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                        </svg>
                        {booking.Hotel_Location}
                      </p>
                    </div>
                    <div className="flex items-center gap-2">
                      {getStatusIcon(booking.Status)}
                      <span className={`px-4 py-2 rounded-full text-sm font-bold ${getStatusColor(booking.Status)}`}>
                        {booking.Status}
                      </span>
                    </div>
                  </div>

                  <div className="grid md:grid-cols-2 gap-6">
                    {/* Left Column - Booking Details */}
                    <div className="space-y-3">
                      <div className="flex items-center text-gray-700">
                        <svg className="w-5 h-5 mr-3 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                        </svg>
                        <div>
                          <span className="text-sm text-gray-500">Check-in:</span>
                          <span className="ml-2 font-semibold">{formatDate(booking.Check_in)}</span>
                        </div>
                      </div>

                      <div className="flex items-center text-gray-700">
                        <svg className="w-5 h-5 mr-3 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                        </svg>
                        <div>
                          <span className="text-sm text-gray-500">Check-out:</span>
                          <span className="ml-2 font-semibold">{formatDate(booking.Check_out)}</span>
                        </div>
                      </div>

                      <div className="flex items-center text-gray-700">
                        <svg className="w-5 h-5 mr-3 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
                        </svg>
                        <div>
                          <span className="text-sm text-gray-500">Room:</span>
                          <span className="ml-2 font-semibold">{booking.Room_No} ({booking.Room_Type})</span>
                        </div>
                      </div>

                      <div className="flex items-center text-gray-700">
                        <svg className="w-5 h-5 mr-3 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z" />
                        </svg>
                        <div>
                          <span className="text-sm text-gray-500">Duration:</span>
                          <span className="ml-2 font-semibold">{calculateNights(booking.Check_in, booking.Check_out)} night(s)</span>
                        </div>
                      </div>
                    </div>

                    {/* Right Column - Pricing */}
                    <div className="space-y-3">
                      <div className="bg-blue-50 p-4 rounded-lg border border-blue-200">
                        <div className="flex items-center gap-2 mb-1">
                          <svg className="w-4 h-4 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                          </svg>
                          <div className="text-sm font-semibold text-gray-700">Room Rate</div>
                        </div>
                        <div className="text-3xl font-bold text-blue-600">
                          ₹{parseFloat(booking.Room_Price).toLocaleString()}
                        </div>
                        <div className="text-sm text-gray-600 mt-1">per night</div>
                        <div className="text-xs text-gray-500 mt-2">
                          {calculateNights(booking.Check_in, booking.Check_out)} night(s) × ₹{parseFloat(booking.Room_Price).toLocaleString()} = ₹{(calculateNights(booking.Check_in, booking.Check_out) * parseFloat(booking.Room_Price)).toLocaleString()}
                        </div>
                      </div>

                      {booking.Payment_Amount && (
                        <div className="bg-green-50 p-4 rounded-lg border border-green-200">
                          <div className="flex items-center gap-2 mb-1">
                            <svg className="w-4 h-4 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                            </svg>
                            <div className="text-sm font-semibold text-gray-700">Total Paid</div>
                          </div>
                          <div className="text-3xl font-bold text-green-600">
                            ₹{parseFloat(booking.Payment_Amount).toLocaleString()}
                          </div>
                          {booking.Payment_Method && (
                            <div className="text-sm text-gray-600 mt-2">
                              <span className="font-medium">via {booking.Payment_Method}</span>
                              {booking.Payment_Date && (
                                <div className="text-xs text-gray-500 mt-1">
                                  Paid on {formatDate(booking.Payment_Date)}
                                </div>
                              )}
                            </div>
                          )}
                        </div>
                      )}

                      {!booking.Payment_Amount && (
                        <div className="bg-yellow-50 p-4 rounded-lg">
                          <div className="text-sm text-yellow-800 font-medium">
                            Payment Pending
                          </div>
                        </div>
                      )}
                    </div>
                  </div>

                  {/* Booking ID and Cancel Button */}
                  <div className="mt-4 pt-4 border-t border-gray-200 flex items-center justify-between">
                    <p className="text-xs text-gray-500">
                      Booking ID: <span className="font-mono font-semibold">#{booking.Booking_ID}</span>
                    </p>
                    
                    {/* Small Cancel Button in Corner */}
                    {booking.Status === 'Confirmed' && (
                      <button
                        onClick={() => handleCancelBooking(booking.Booking_ID)}
                        className="px-3 py-1.5 text-xs bg-white hover:bg-red-50 text-red-600 font-medium rounded border border-red-300 hover:border-red-400 transition-all duration-200 flex items-center gap-1.5"
                        title="Cancel this booking"
                      >
                        <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                        </svg>
                        Cancel
                      </button>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
              );
            })()}
          </>
        )}
      </div>
    </div>
    </>
  );
}

export default CustomerDashboard;
