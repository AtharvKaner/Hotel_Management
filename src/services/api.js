// API Base URL
const API_BASE_URL = 'http://localhost:5000/api';

// Generic API call handler
const apiCall = async (endpoint, options = {}) => {
  try {
    const response = await fetch(`${API_BASE_URL}${endpoint}`, {
      headers: {
        'Content-Type': 'application/json',
        ...options.headers,
      },
      ...options,
    });

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.message || 'API request failed');
    }

    return data;
  } catch (error) {
    console.error('API Error:', error);
    throw error;
  }
};

// Hotel API
export const hotelAPI = {
  // Get all hotels with optional filters
  getAllHotels: async (filters = {}) => {
    const queryParams = new URLSearchParams();
    
    if (filters.location) queryParams.append('location', filters.location);
    if (filters.minPrice) queryParams.append('minPrice', filters.minPrice);
    if (filters.maxPrice) queryParams.append('maxPrice', filters.maxPrice);
    if (filters.minRating) queryParams.append('minRating', filters.minRating);
    if (filters.sortBy) queryParams.append('sortBy', filters.sortBy);
    if (filters.amenities && filters.amenities.length > 0) {
      filters.amenities.forEach(amenity => queryParams.append('amenities', amenity));
    }

    const queryString = queryParams.toString();
    const endpoint = queryString ? `/hotels?${queryString}` : '/hotels';
    
    return await apiCall(endpoint);
  },

  // Get single hotel by ID
  getHotelById: async (id) => {
    return await apiCall(`/hotels/${id}`);
  },

  // Get hotel availability
  getHotelAvailability: async (id) => {
    return await apiCall(`/hotels/${id}/availability`);
  },
};

// Booking API
export const bookingAPI = {
  // Get all bookings
  getAllBookings: async () => {
    return await apiCall('/bookings');
  },

  // Get single booking by ID
  getBookingById: async (id) => {
    return await apiCall(`/bookings/${id}`);
  },

  // Create new booking
  createBooking: async (bookingData) => {
    return await apiCall('/bookings', {
      method: 'POST',
      body: JSON.stringify(bookingData),
    });
  },

  // Update booking
  updateBooking: async (id, bookingData) => {
    return await apiCall(`/bookings/${id}`, {
      method: 'PUT',
      body: JSON.stringify(bookingData),
    });
  },

  // Cancel booking
  cancelBooking: async (id) => {
    return await apiCall(`/bookings/${id}`, {
      method: 'DELETE',
    });
  },

  // Get bookings by user email
  getUserBookings: async (email) => {
    return await apiCall(`/bookings/user/${email}`);
  },
};

// Wishlist API (Using email instead of userId for MySQL integration)
export const wishlistAPI = {
  // Get user's wishlist by email
  getWishlist: async (email) => {
    return await apiCall(`/wishlist?email=${email}`);
  },

  // Add hotel to wishlist
  addToWishlist: async (email, hotelId) => {
    return await apiCall('/wishlist', {
      method: 'POST',
      body: JSON.stringify({ email, hotel_id: hotelId }),
    });
  },

  // Remove hotel from wishlist
  removeFromWishlist: async (email, hotelId) => {
    return await apiCall(`/wishlist/${hotelId}?email=${email}`, {
      method: 'DELETE',
    });
  },

  // Clear entire wishlist
  clearWishlist: async (email) => {
    return await apiCall(`/wishlist/clear?email=${email}`, {
      method: 'DELETE',
    });
  },
};

// Customer API
export const customerAPI = {
  // Get all customers
  getAllCustomers: async () => {
    return await apiCall('/customers');
  },

  // Get customer by ID
  getCustomerById: async (id) => {
    return await apiCall(`/customers/${id}`);
  },

  // Get customer by email
  getCustomerByEmail: async (email) => {
    return await apiCall(`/customers/email/${email}`);
  },

  // Create new customer
  createCustomer: async (customerData) => {
    return await apiCall('/customers', {
      method: 'POST',
      body: JSON.stringify(customerData),
    });
  },

  // Update customer
  updateCustomer: async (id, customerData) => {
    return await apiCall(`/customers/${id}`, {
      method: 'PUT',
      body: JSON.stringify(customerData),
    });
  },

  // Delete customer
  deleteCustomer: async (id) => {
    return await apiCall(`/customers/${id}`, {
      method: 'DELETE',
    });
  },

  // Get customer bookings
  getCustomerBookings: async (id) => {
    return await apiCall(`/customers/${id}/bookings`);
  },
};

export default {
  hotelAPI,
  bookingAPI,
  wishlistAPI,
  customerAPI,
};
