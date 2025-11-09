// Example: How to integrate the backend API with your frontend components

import { hotelAPI, bookingAPI, wishlistAPI } from './services/api';

// ===========================
// Example 1: Fetching Hotels
// ===========================

// In your App.jsx or component where you fetch hotels:
const fetchHotels = async () => {
  try {
    const response = await hotelAPI.getAllHotels({
      location: 'New York',
      minPrice: 100,
      maxPrice: 500,
      minRating: 4.0,
      sortBy: 'price-low'
    });
    
    if (response.success) {
      const hotels = response.data;
      setFilteredHotels(hotels); // Update your state
    }
  } catch (error) {
    console.error('Error fetching hotels:', error);
  }
};

// ===========================
// Example 2: Creating a Booking
// ===========================

// In your BookingModal.jsx component:
const handleConfirmBooking = async (bookingData) => {
  try {
    const response = await bookingAPI.createBooking({
      hotelId: hotel.id,
      hotelName: hotel.name,
      guestName: bookingData.name,
      guestEmail: bookingData.email,
      guestPhone: bookingData.phone,
      checkIn: bookingData.checkIn,
      checkOut: bookingData.checkOut,
      guests: bookingData.guests,
      roomType: bookingData.roomType || 'Standard',
      specialRequests: bookingData.specialRequests || '',
      totalPrice: hotel.price * calculateNights(bookingData.checkIn, bookingData.checkOut)
    });

    if (response.success) {
      console.log('Booking created:', response.data);
      // Show confirmation modal with booking details
      setConfirmedBooking(response.data);
    }
  } catch (error) {
    console.error('Error creating booking:', error);
    alert('Failed to create booking. Please try again.');
  }
};

// ===========================
// Example 3: Wishlist Management
// ===========================

// In your App.jsx for wishlist operations:
const USER_ID = 'user123'; // In production, get this from authentication

// Load wishlist from backend
const loadWishlist = async () => {
  try {
    const response = await wishlistAPI.getWishlist(USER_ID);
    if (response.success) {
      setWishlist(response.data);
    }
  } catch (error) {
    console.error('Error loading wishlist:', error);
  }
};

// Add to wishlist
const addToWishlist = async (hotel) => {
  try {
    const response = await wishlistAPI.addToWishlist(USER_ID, hotel);
    if (response.success) {
      setWishlist(response.data);
    }
  } catch (error) {
    console.error('Error adding to wishlist:', error);
  }
};

// Remove from wishlist
const removeFromWishlist = async (hotelId) => {
  try {
    const response = await wishlistAPI.removeFromWishlist(USER_ID, hotelId);
    if (response.success) {
      setWishlist(response.data);
    }
  } catch (error) {
    console.error('Error removing from wishlist:', error);
  }
};

// ===========================
// Example 4: Search with Backend
// ===========================

// In your SearchBar component's handleSubmit:
const handleSearch = async (searchParams) => {
  try {
    const response = await hotelAPI.getAllHotels({
      location: searchParams.location,
      // Add other search params as needed
    });

    if (response.success) {
      onSearch(response.data); // Pass hotels to parent component
    }
  } catch (error) {
    console.error('Error searching hotels:', error);
  }
};

// ===========================
// Example 5: Get Hotel Details
// ===========================

// In your HotelDetails component:
const fetchHotelDetails = async (hotelId) => {
  try {
    const response = await hotelAPI.getHotelById(hotelId);
    if (response.success) {
      setHotel(response.data);
    }
  } catch (error) {
    console.error('Error fetching hotel details:', error);
  }
};

// ===========================
// Example 6: Check Availability
// ===========================

const checkAvailability = async (hotelId) => {
  try {
    const response = await hotelAPI.getHotelAvailability(hotelId);
    if (response.success) {
      console.log('Available rooms:', response.data.availableRooms);
    }
  } catch (error) {
    console.error('Error checking availability:', error);
  }
};

// ===========================
// Example 7: Get User Bookings
// ===========================

const getUserBookings = async (email) => {
  try {
    const response = await bookingAPI.getUserBookings(email);
    if (response.success) {
      console.log('User bookings:', response.data);
      setUserBookings(response.data);
    }
  } catch (error) {
    console.error('Error fetching user bookings:', error);
  }
};

// ===========================
// Example 8: Cancel Booking
// ===========================

const cancelBooking = async (bookingId) => {
  try {
    const response = await bookingAPI.cancelBooking(bookingId);
    if (response.success) {
      console.log('Booking cancelled:', response.data);
      // Refresh bookings list
      await getUserBookings(userEmail);
    }
  } catch (error) {
    console.error('Error cancelling booking:', error);
  }
};

export {
  fetchHotels,
  handleConfirmBooking,
  loadWishlist,
  addToWishlist,
  removeFromWishlist,
  handleSearch,
  fetchHotelDetails,
  checkAvailability,
  getUserBookings,
  cancelBooking
};
