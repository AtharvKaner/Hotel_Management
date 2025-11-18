import { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Header from './components/Header';
import SearchBar from './components/SearchBar';
import HotelCard from './components/HotelCard';
import HotelDetails from './components/HotelDetails';
import BookingModal from './components/BookingModal';
import ConfirmationModal from './components/ConfirmationModal';
import FilterModal from './components/FilterModal';
import WishlistModal from './components/WishlistModal';
import Login from './components/Login';
import AdminDashboard from './components/AdminDashboard';
import HotelsWithRooms from './components/HotelsWithRooms';
import CustomerDashboard from './components/CustomerDashboard';
import { hotelAPI } from './services/api';

function HotelList({ wishlist, toggleWishlist, isInWishlist, showWishlist, setShowWishlist }) {
  const [hotels, setHotels] = useState([]);
  const [filteredHotels, setFilteredHotels] = useState([]);
  const [selectedHotel, setSelectedHotel] = useState(null);
  const [confirmedBooking, setConfirmedBooking] = useState(null);
  const [sortBy, setSortBy] = useState('recommended');
  const [filters, setFilters] = useState({
    priceRange: [0, 20000],
    rating: 0,
    amenities: [],
    location: ''
  });
  const [showFilters, setShowFilters] = useState(false);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Fetch hotels from backend API on component mount
  useEffect(() => {
    const fetchHotels = async () => {
      try {
        setLoading(true);
        setError(null);
        const response = await hotelAPI.getAllHotels({
          ...filters,
          sortBy: sortBy
        });
        console.log('API Response:', response);
        
        // Transform backend data to match frontend structure
        const transformedHotels = response.data.map(hotel => ({
          id: hotel.id || hotel.hotel_id,
          name: hotel.name,
          location: hotel.location,
          rating: parseFloat(hotel.rating) || 0,
          reviews: hotel.reviews || 0,
          price: hotel.price || parseFloat(hotel.price_per_night) || 0,
          image: hotel.image_url,
          images: hotel.image_url ? [hotel.image_url] : [],
          amenities: typeof hotel.amenities === 'string' ? JSON.parse(hotel.amenities) : (hotel.amenities || []),
          description: hotel.description || '',
          fullDescription: hotel.description || '',
          facilities: [],
          policies: {
            checkIn: hotel.check_in_time || '3:00 PM',
            checkOut: hotel.check_out_time || '11:00 AM',
            cancellation: 'Free cancellation up to 48 hours before arrival',
            pets: 'Contact hotel for pet policy',
            smoking: 'Non-smoking property'
          },
          roomTypes: []
        }));
        
        console.log('Transformed Hotels:', transformedHotels);
        setHotels(transformedHotels);
        setFilteredHotels(transformedHotels);
        setLoading(false);
      } catch (err) {
        console.error('Error fetching hotels:', err);
        setError('Failed to load hotels. Please check your backend connection.');
        setLoading(false);
      }
    };

    fetchHotels();
  }, [filters, sortBy]);

  // Auto-apply filters when they change
  useEffect(() => {
    if (hotels.length > 0) {
      const filtered = applyFilters(hotels);
      setFilteredHotels(filtered);
    }
  }, [filters, hotels]);

  const sortHotels = (hotelsToSort, sortType) => {
    const sorted = [...hotelsToSort];
    
    switch (sortType) {
      case 'price-low':
        return sorted.sort((a, b) => a.price - b.price);
      case 'price-high':
        return sorted.sort((a, b) => b.price - a.price);
      case 'rating':
        return sorted.sort((a, b) => b.rating - a.rating);
      case 'name':
        return sorted.sort((a, b) => a.name.localeCompare(b.name));
      case 'recommended':
      default:
        return sorted.sort((a, b) => (b.rating * b.reviews) - (a.rating * a.reviews));
    }
  };

  const applyFilters = (hotelsToFilter) => {
    return hotelsToFilter.filter(hotel => {
      const matchesPrice = hotel.price >= filters.priceRange[0] && hotel.price <= filters.priceRange[1];
      const matchesRating = hotel.rating >= filters.rating;
      const matchesLocation = !filters.location || 
        hotel.location.toLowerCase().includes(filters.location.toLowerCase()) ||
        hotel.name.toLowerCase().includes(filters.location.toLowerCase());
      const matchesAmenities = filters.amenities.length === 0 || 
        filters.amenities.every(amenity => 
          hotel.amenities.some(hotelAmenity => 
            hotelAmenity.toLowerCase().includes(amenity.toLowerCase())
          )
        );

      return matchesPrice && matchesRating && matchesLocation && matchesAmenities;
    });
  };

  const handleSearch = (searchParams) => {
    const newFilters = {
      ...filters,
      location: searchParams.location || ''
    };
    setFilters(newFilters);
    
    let filtered = hotels;
    if (searchParams.location) {
      filtered = hotels.filter(hotel =>
        hotel.location.toLowerCase().includes(searchParams.location.toLowerCase()) ||
        hotel.name.toLowerCase().includes(searchParams.location.toLowerCase())
      );
    }
    
    filtered = applyFilters(filtered);
    filtered = sortHotels(filtered, sortBy);
    setFilteredHotels(filtered);
  };

  const handleSortChange = (newSortBy) => {
    setSortBy(newSortBy);
  };

  const handleFiltersChange = (newFilters) => {
    setFilters(newFilters);
  };

  const handleBook = (hotel) => {
    // Check if user is logged in
    const user = JSON.parse(localStorage.getItem('user') || '{}');
    if (!user.customerId) {
      // Redirect to login page
      alert('Please login to book a room');
      window.location.href = '/login';
      return;
    }
    setSelectedHotel(hotel);
  };

  const handleConfirmBooking = (bookingData) => {
    setConfirmedBooking(bookingData);
    setSelectedHotel(null);
  };

  const handleCloseModals = () => {
    setSelectedHotel(null);
    setConfirmedBooking(null);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <SearchBar onSearch={handleSearch} />

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Loading State */}
        {loading && (
          <div className="text-center py-16">
            <div className="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mb-4"></div>
            <p className="text-gray-600">Loading hotels from database...</p>
          </div>
        )}

        {/* Error State */}
        {error && (
          <div className="max-w-2xl mx-auto text-center py-16">
            <div className="bg-red-50 border border-red-200 rounded p-6 mb-6">
              <svg className="w-12 h-12 text-red-500 mx-auto mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              <h3 className="text-xl font-bold text-red-900 mb-2">Connection Error</h3>
              <p className="text-red-700 mb-4">{error}</p>
              <p className="text-sm text-red-600">
                Make sure your backend server is running on <code className="bg-red-100 px-2 py-1 rounded">http://localhost:5000</code>
              </p>
              <button 
                onClick={() => window.location.reload()}
                className="mt-4 btn-primary"
              >
                Retry Connection
              </button>
            </div>
          </div>
        )}

        {/* Main Content */}
        {!loading && !error && (
        <>
        <div className="flex flex-col md:flex-row md:items-center justify-between mb-8 space-y-4 md:space-y-0">
          <div>
            <h2 className="text-2xl font-bold text-gray-900 mb-1">
              {filteredHotels.length === hotels.length
                ? 'Featured Hotels'
                : `Found ${filteredHotels.length} Hotels`}
            </h2>
            <p className="text-gray-600">
              Discover luxury accommodations
            </p>
          </div>
          
          <div className="flex items-center space-x-3">
            <div className="relative">
              <select 
                value={sortBy}
                onChange={(e) => handleSortChange(e.target.value)}
                className="appearance-none bg-white border border-gray-300 rounded px-4 py-2 pr-10 focus:outline-none focus:ring-2 focus:ring-blue-500 text-gray-700"
              >
                <option value="recommended">Sort by: Recommended</option>
                <option value="price-low">Price: Low to High</option>
                <option value="price-high">Price: High to Low</option>
                <option value="rating">Rating: High to Low</option>
                <option value="name">Name: A to Z</option>
              </select>
              <div className="absolute inset-y-0 right-0 flex items-center px-3 pointer-events-none">
                <svg className="w-4 h-4 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                </svg>
              </div>
            </div>

            <button 
              onClick={() => setShowFilters(true)}
              className="flex items-center space-x-2 bg-white border border-gray-300 rounded px-4 py-2 text-gray-700 hover:bg-gray-50"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 4a1 1 0 011-1h16a1 1 0 011 1v2.586a1 1 0 01-.293.707l-6.414 6.414a1 1 0 00-.293.707V17l-4 2v-6.586a1 1 0 00-.293-.707L3.293 7.707A1 1 0 013 7V4z" />
              </svg>
              <span className="hidden sm:inline">Filters</span>
              {(filters.amenities.length > 0 || filters.rating > 0 || filters.priceRange[0] > 0 || filters.priceRange[1] < 1000) && (
                <span className="bg-blue-600 text-white text-xs rounded-full px-2 py-0.5 min-w-[20px] text-center">
                  {filters.amenities.length + (filters.rating > 0 ? 1 : 0) + 
                   (filters.priceRange[0] > 0 || filters.priceRange[1] < 1000 ? 1 : 0)}
                </span>
              )}
            </button>
          </div>
        </div>

        {filteredHotels.length === 0 ? (
          <div className="text-center py-16">
            <div className="max-w-md mx-auto">
              <div className="mb-6">
                <div className="bg-gray-200 p-6 rounded-full inline-block">
                  <svg className="w-12 h-12 text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                  </svg>
                </div>
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">No hotels found</h3>
              <p className="text-gray-600 mb-6">
                We couldn't find any hotels matching your criteria. Try adjusting your search.
              </p>
              <button 
                onClick={() => handleSearch({})}
                className="btn-primary"
              >
                Show All Hotels
              </button>
            </div>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredHotels.map((hotel) => (
              <HotelCard 
                key={hotel.id}
                hotel={hotel} 
                onBook={handleBook} 
                onToggleWishlist={toggleWishlist}
                isInWishlist={isInWishlist(hotel.id)}
              />
            ))}
          </div>
        )}

        {/* Features Section */}
        <section className="mt-16 py-12 bg-white rounded border border-gray-200">
          <div className="max-w-4xl mx-auto text-center px-8">
            <h3 className="text-2xl font-bold text-gray-900 mb-8">
              Why Choose LuxuryStay?
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {[
                {
                  icon: (
                    <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                    </svg>
                  ),
                  title: "Best Price Guarantee",
                  description: "Find a lower price? We'll match it and give you an extra 5% off."
                },
                {
                  icon: (
                    <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                  ),
                  title: "24/7 Customer Support",
                  description: "Our dedicated team is available around the clock to assist you."
                },
                {
                  icon: (
                    <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z" />
                    </svg>
                  ),
                  title: "Exclusive Deals",
                  description: "Access special offers and member-only discounts on luxury hotels."
                }
              ].map((feature, index) => (
                <div key={index}>
                  <div className="bg-white border border-gray-200 rounded p-6">
                    <div className="text-blue-600 mb-4">
                      {feature.icon}
                    </div>
                    <h4 className="text-lg font-semibold text-gray-900 mb-2">
                      {feature.title}
                    </h4>
                    <p className="text-gray-600 text-sm">
                      {feature.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
        </>
        )}
        {/* End of main content conditional */}
      </main>

      {selectedHotel && (
        <BookingModal
          hotel={selectedHotel}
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

      <FilterModal
        filters={filters}
        onFiltersChange={handleFiltersChange}
        onClose={() => setShowFilters(false)}
        isOpen={showFilters}
      />
    </div>
  );
}

function App() {
  const [wishlist, setWishlist] = useState(() => {
    const saved = localStorage.getItem('hotelWishlist');
    return saved ? JSON.parse(saved) : [];
  });
  const [showWishlist, setShowWishlist] = useState(false);

  // Save wishlist to localStorage when it changes
  useEffect(() => {
    localStorage.setItem('hotelWishlist', JSON.stringify(wishlist));
  }, [wishlist]);

  const toggleWishlist = (hotel) => {
    setWishlist(prev => {
      const isInWishlist = prev.some(item => item.id === hotel.id);
      if (isInWishlist) {
        return prev.filter(item => item.id !== hotel.id);
      } else {
        return [...prev, hotel];
      }
    });
  };

  const isInWishlist = (hotelId) => {
    return wishlist.some(hotel => hotel.id === hotelId);
  };

  return (
    <Router>
      <div className="min-h-screen bg-gray-50">
        <Header 
          wishlistCount={wishlist.length}
          onOpenWishlist={() => setShowWishlist(true)}
        />
        <Routes>
          <Route 
            path="/" 
            element={
              <HotelList 
                wishlist={wishlist}
                toggleWishlist={toggleWishlist}
                isInWishlist={isInWishlist}
                showWishlist={showWishlist}
                setShowWishlist={setShowWishlist}
              />
            } 
          />
          <Route 
            path="/hotel/:id" 
            element={
              <HotelDetails 
                toggleWishlist={toggleWishlist}
                isInWishlist={isInWishlist}
              />
            } 
          />
          <Route 
            path="/login" 
            element={<Login />} 
          />
          <Route 
            path="/admin" 
            element={<AdminDashboard />} 
          />
          <Route 
            path="/hotels-rooms" 
            element={<HotelsWithRooms />} 
          />
          <Route 
            path="/my-bookings" 
            element={<CustomerDashboard />} 
          />
        </Routes>

        <WishlistModal
          wishlist={wishlist}
          onClose={() => setShowWishlist(false)}
          isOpen={showWishlist}
          onToggleWishlist={toggleWishlist}
          onBook={(hotel) => {
            // You might want to handle booking from wishlist
            console.log('Booking from wishlist:', hotel);
          }}
        />
      </div>
    </Router>
  );
}

export default App;
