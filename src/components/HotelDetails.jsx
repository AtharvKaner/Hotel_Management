import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { hotelAPI } from '../services/api';
import BookingModal from './BookingModal';
import ConfirmationModal from './ConfirmationModal';

function HotelDetails({ toggleWishlist, isInWishlist }) {
  const { id } = useParams();
  const navigate = useNavigate();
  const [hotel, setHotel] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  
  const [selectedImage, setSelectedImage] = useState(0);
  const [selectedRoom, setSelectedRoom] = useState(null);
  const [showBookingModal, setShowBookingModal] = useState(false);
  const [confirmedBooking, setConfirmedBooking] = useState(null);

  // Fetch hotel details from backend API
  useEffect(() => {
    const fetchHotel = async () => {
      try {
        setLoading(true);
        setError(null);
        const response = await hotelAPI.getHotelById(id);
        
        // Transform backend data to match frontend structure
        const hotelData = response.data;
        const transformedHotel = {
          id: hotelData.hotel_id,
          name: hotelData.name,
          location: hotelData.location,
          rating: parseFloat(hotelData.rating) || 0,
          reviews: hotelData.reviews || 0,
          price: parseFloat(hotelData.price_per_night),
          image: hotelData.image_url,
          images: hotelData.image_url ? [hotelData.image_url] : [],
          amenities: hotelData.amenities ? JSON.parse(hotelData.amenities) : [],
          description: hotelData.description || '',
          fullDescription: hotelData.description || '',
          policies: {
            checkIn: hotelData.check_in_time || '3:00 PM',
            checkOut: hotelData.check_out_time || '11:00 AM',
            cancellation: 'Free cancellation up to 48 hours before arrival',
            pets: 'Contact hotel for pet policy',
            smoking: 'Non-smoking property'
          }
        };
        
        setHotel(transformedHotel);
        setLoading(false);
      } catch (err) {
        console.error('Error fetching hotel:', err);
        setError('Failed to load hotel details.');
        setLoading(false);
      }
    };

    fetchHotel();
  }, [id]);

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mb-4"></div>
          <p className="text-gray-600">Loading hotel details...</p>
        </div>
      </div>
    );
  }

  if (error || !hotel) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">
            {error ? 'Error Loading Hotel' : 'Hotel Not Found'}
          </h2>
          <p className="text-gray-600 mb-6">{error || 'The hotel you are looking for does not exist.'}</p>
          <button 
            onClick={() => navigate('/')}
            className="btn-primary"
          >
            Back to Hotels
          </button>
        </div>
      </div>
    );
  }

  const handleBooking = (roomType = null) => {
    setSelectedRoom(roomType);
    setShowBookingModal(true);
  };

  const handleConfirmBooking = (bookingData) => {
    setConfirmedBooking({ ...bookingData, room: selectedRoom });
    setShowBookingModal(false);
    setSelectedRoom(null);
  };

  const handleCloseModals = () => {
    setShowBookingModal(false);
    setConfirmedBooking(null);
    setSelectedRoom(null);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header with back button and wishlist */}
      <div className="bg-white sticky top-0 z-40 border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center justify-between">
            <button
              onClick={() => navigate('/')}
              className="flex items-center space-x-2 text-gray-700 hover:text-blue-600"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
              </svg>
              <span className="font-medium">Back to Hotels</span>
            </button>

            {/* Wishlist Button */}
            <button
              onClick={() => toggleWishlist(hotel)}
              className={`flex items-center space-x-2 px-4 py-2 rounded ${
                isInWishlist(hotel.id)
                  ? 'bg-red-500 text-white hover:bg-red-600'
                  : 'bg-white border border-gray-300 text-gray-700 hover:bg-gray-50'
              }`}
            >
              <svg className="w-5 h-5" fill={isInWishlist(hotel.id) ? "currentColor" : "none"} stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
              </svg>
              <span className="font-medium hidden sm:inline">
                {isInWishlist(hotel.id) ? 'Remove from Wishlist' : 'Add to Wishlist'}
              </span>
            </button>
          </div>
        </div>
      </div>

      {/* Hero Section with Image Gallery */}
      <section className="relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
            {/* Main Image */}
            <div className="lg:col-span-2">
              <div className="relative rounded overflow-hidden border border-gray-200">
                <img
                  src={hotel.images ? hotel.images[selectedImage] : hotel.image}
                  alt={hotel.name}
                  className="w-full h-96 lg:h-[500px] object-cover"
                />
                
                {/* Image Navigation */}
                {hotel.images && hotel.images.length > 1 && (
                  <>
                    <button
                      onClick={() => setSelectedImage(selectedImage === 0 ? hotel.images.length - 1 : selectedImage - 1)}
                      className="absolute left-4 top-1/2 transform -translate-y-1/2 bg-white hover:bg-gray-100 text-gray-800 p-2 rounded shadow"
                    >
                      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                      </svg>
                    </button>
                    <button
                      onClick={() => setSelectedImage(selectedImage === hotel.images.length - 1 ? 0 : selectedImage + 1)}
                      className="absolute right-4 top-1/2 transform -translate-y-1/2 bg-white hover:bg-gray-100 text-gray-800 p-2 rounded shadow"
                    >
                      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                      </svg>
                    </button>
                  </>
                )}
              </div>

              {/* Thumbnail Images */}
              {hotel.images && hotel.images.length > 1 && (
                <div className="flex space-x-3 mt-4 overflow-x-auto pb-2">
                  {hotel.images.map((img, index) => (
                    <button
                      key={index}
                      onClick={() => setSelectedImage(index)}
                      className={`relative flex-shrink-0 w-16 h-16 rounded overflow-hidden border-2 ${
                        selectedImage === index 
                          ? 'border-blue-500' 
                          : 'border-gray-300 opacity-70 hover:opacity-100'
                      }`}
                    >
                      <img src={img} alt={`${hotel.name} ${index + 1}`} className="w-full h-full object-cover" />
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Hotel Info Card */}
            <div className="lg:col-span-1">
              <div className="bg-white rounded border border-gray-200 p-6 shadow-md">
                <div className="mb-6">
                  <h1 className="text-2xl font-bold text-gray-900 mb-2">{hotel.name}</h1>
                  <div className="flex items-center text-slate-600 mb-4">
                    <svg className="w-5 h-5 mr-2 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                    </svg>
                    <span className="font-medium">{hotel.location}</span>
                  </div>
                  
                  {/* Rating */}
                  <div className="flex items-center space-x-4 mb-6">
                    <div className="flex items-center space-x-2">
                      <div className="flex items-center space-x-1">
                        {[...Array(5)].map((_, i) => (
                          <svg 
                            key={i} 
                            className={`w-5 h-5 ${i < Math.floor(hotel.rating) ? 'text-yellow-400 fill-current' : 'text-gray-300'}`} 
                            viewBox="0 0 20 20"
                          >
                            <path d="M10 15l-5.878 3.09 1.123-6.545L.489 6.91l6.572-.955L10 0l2.939 5.955 6.572.955-4.756 4.635 1.123 6.545z"/>
                          </svg>
                        ))}
                      </div>
                      <span className="font-bold text-slate-900">{hotel.rating}</span>
                    </div>
                    <span className="text-slate-600">({hotel.reviews} reviews)</span>
                  </div>
                </div>

                {/* Price */}
                <div className="mb-6">
                  <div className="text-center p-4 bg-blue-50 rounded border border-blue-200">
                    <div className="text-2xl font-bold text-blue-600">${hotel.price}</div>
                    <div className="text-gray-600 text-sm">per night</div>
                  </div>
                </div>

                {/* Quick Book Button */}
                <button
                  onClick={() => handleBooking()}
                  className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 px-6 rounded"
                >
                  Book Now
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-16">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Left Column - Details */}
          <div className="lg:col-span-2 space-y-8">
            {/* Description */}
            <section className="bg-white rounded border border-gray-200 p-6">
              <h2 className="text-xl font-bold text-gray-900 mb-4">About This Hotel</h2>
              <p className="text-gray-700 leading-relaxed">
                {hotel.fullDescription || hotel.description}
              </p>
            </section>

            {/* Amenities */}
            <section className="bg-white rounded border border-gray-200 p-6">
              <h2 className="text-xl font-bold text-gray-900 mb-4">Amenities</h2>
              <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                {hotel.amenities.map((amenity, index) => (
                  <div key={index} className="flex items-center space-x-2 p-2 bg-blue-50 rounded border border-blue-100">
                    <svg className="w-4 h-4 text-blue-600 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    <span className="text-gray-700 text-sm">{amenity}</span>
                  </div>
                ))}
              </div>
            </section>

            {/* Facilities */}
            {hotel.facilities && (
              <section className="glass-effect rounded-3xl p-8 card-shadow animate-slide-up animate-stagger-3">
                <h2 className="text-2xl font-display font-bold text-slate-900 mb-6 flex items-center space-x-3">
                  <svg className="w-7 h-7 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
                  </svg>
                  <span>Hotel Facilities</span>
                </h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {hotel.facilities.map((facility, index) => (
                    <div key={index} className="flex items-center space-x-3 p-4 bg-white/60 rounded-xl border border-slate-200 hover:bg-white hover:shadow-md transition-all duration-300">
                      <div className="w-2 h-2 bg-gradient-to-r from-blue-600 to-purple-600 rounded-full"></div>
                      <span className="text-slate-700 font-medium">{facility}</span>
                    </div>
                  ))}
                </div>
              </section>
            )}

            {/* Room Types */}
            {hotel.roomTypes && (
              <section className="glass-effect rounded-3xl p-8 card-shadow animate-slide-up animate-stagger-4">
                <h2 className="text-2xl font-display font-bold text-slate-900 mb-6 flex items-center space-x-3">
                  <svg className="w-7 h-7 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
                  </svg>
                  <span>Available Rooms</span>
                </h2>
                <div className="space-y-4">
                  {hotel.roomTypes.map((room, index) => (
                    <div key={index} className="bg-gradient-to-r from-white/80 to-blue-50/80 rounded-2xl p-6 border border-blue-100 hover:shadow-lg transition-all duration-300">
                      <div className="flex flex-col md:flex-row justify-between items-start md:items-center space-y-4 md:space-y-0">
                        <div className="flex-1">
                          <h3 className="text-xl font-display font-bold text-slate-900 mb-2">{room.name}</h3>
                          <div className="flex flex-wrap gap-4 text-sm text-slate-600">
                            <span className="flex items-center space-x-1">
                              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 8V4a1 1 0 011-1h14a1 1 0 011 1v4M4 8h16M4 8v8a1 1 0 001 1h11M20 8v8a1 1 0 01-1 1h-3" />
                              </svg>
                              <span>{room.size}</span>
                            </span>
                            <span className="flex items-center space-x-1">
                              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 21h18M3 7v1a3 3 0 003 3h12a3 3 0 003-3V7M3 7l2.45-4.9A2 2 0 017.24 1h9.52a2 2 0 011.79 1.1L21 7M12 15v2" />
                              </svg>
                              <span>{room.beds}</span>
                            </span>
                            <span className="flex items-center space-x-1">
                              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197m13.5-9a2.5 2.5 0 11-5 0 2.5 2.5 0 015 0z" />
                              </svg>
                              <span>Up to {room.guests} guests</span>
                            </span>
                          </div>
                        </div>
                        <div className="text-center">
                          <div className="text-2xl font-bold gradient-text mb-2">${room.price}</div>
                          <div className="text-slate-600 text-sm mb-4">per night</div>
                          <button
                            onClick={() => handleBooking(room)}
                            className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white font-semibold py-2 px-6 rounded-xl shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-300"
                          >
                            Select Room
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </section>
            )}
          </div>

          {/* Right Column - Policies & Info */}
          <div className="lg:col-span-1 space-y-6">
            {/* Hotel Policies */}
            {hotel.policies && (
              <section className="glass-effect rounded-3xl p-6 card-shadow animate-slide-up animate-stagger-2">
                <h3 className="text-xl font-display font-bold text-slate-900 mb-4 flex items-center space-x-2">
                  <svg className="w-6 h-6 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                  </svg>
                  <span>Hotel Policies</span>
                </h3>
                <div className="space-y-3">
                  <div className="flex justify-between items-center py-2 border-b border-slate-200">
                    <span className="text-slate-600 font-medium">Check-in:</span>
                    <span className="text-slate-900 font-semibold">{hotel.policies.checkIn}</span>
                  </div>
                  <div className="flex justify-between items-center py-2 border-b border-slate-200">
                    <span className="text-slate-600 font-medium">Check-out:</span>
                    <span className="text-slate-900 font-semibold">{hotel.policies.checkOut}</span>
                  </div>
                  <div className="py-2">
                    <div className="text-slate-600 font-medium mb-1">Cancellation:</div>
                    <div className="text-slate-900 text-sm">{hotel.policies.cancellation}</div>
                  </div>
                  <div className="py-2">
                    <div className="text-slate-600 font-medium mb-1">Pet Policy:</div>
                    <div className="text-slate-900 text-sm">{hotel.policies.pets}</div>
                  </div>
                  <div className="py-2">
                    <div className="text-slate-600 font-medium mb-1">Smoking:</div>
                    <div className="text-slate-900 text-sm">{hotel.policies.smoking}</div>
                  </div>
                </div>
              </section>
            )}

            {/* Contact Info */}
            <section className="glass-effect rounded-3xl p-6 card-shadow animate-slide-up animate-stagger-3">
              <h3 className="text-xl font-display font-bold text-slate-900 mb-4 flex items-center space-x-2">
                <svg className="w-6 h-6 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                </svg>
                <span>Need Help?</span>
              </h3>
              <div className="space-y-4">
                <button className="w-full text-left p-4 bg-gradient-to-r from-blue-50 to-purple-50 rounded-xl border border-blue-100 hover:from-blue-100 hover:to-purple-100 transition-colors duration-300">
                  <div className="flex items-center space-x-3">
                    <svg className="w-5 h-5 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                    </svg>
                    <div>
                      <div className="font-semibold text-slate-900">Call Hotel</div>
                      <div className="text-sm text-slate-600">24/7 Customer Service</div>
                    </div>
                  </div>
                </button>
                <button className="w-full text-left p-4 bg-gradient-to-r from-green-50 to-blue-50 rounded-xl border border-green-100 hover:from-green-100 hover:to-blue-100 transition-colors duration-300">
                  <div className="flex items-center space-x-3">
                    <svg className="w-5 h-5 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 8h10M7 12h4m1 8l-4-4H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-3l-4 4z" />
                    </svg>
                    <div>
                      <div className="font-semibold text-slate-900">Live Chat</div>
                      <div className="text-sm text-slate-600">Get instant answers</div>
                    </div>
                  </div>
                </button>
              </div>
            </section>
          </div>
        </div>
      </div>

      {/* Modals */}
      {showBookingModal && (
        <BookingModal
          hotel={{ ...hotel, price: selectedRoom ? selectedRoom.price : hotel.price }}
          onClose={handleCloseModals}
          onConfirm={handleConfirmBooking}
        />
      )}

      {confirmedBooking && (
        <ConfirmationModal
          booking={confirmedBooking}
          onClose={handleCloseModals}
        />
      )}
    </div>
  );
}

export default HotelDetails;