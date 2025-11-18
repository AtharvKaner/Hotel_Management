import React, { useState, useEffect } from 'react';

const FilterModal = ({ filters, onFiltersChange, onClose, isOpen }) => {
  const [localFilters, setLocalFilters] = useState(filters);

  useEffect(() => {
    setLocalFilters(filters);
  }, [filters]);

  const handleApplyFilters = () => {
    onFiltersChange(localFilters);
    onClose();
  };

  const handleClearFilters = () => {
    const clearedFilters = {
      priceRange: [0, 20000],
      rating: 0,
      location: '',
      amenities: []
    };
    setLocalFilters(clearedFilters);
  };

  const toggleAmenity = (amenity) => {
    setLocalFilters(prev => ({
      ...prev,
      amenities: prev.amenities.includes(amenity)
        ? prev.amenities.filter(a => a !== amenity)
        : [...prev.amenities, amenity]
    }));
  };

  const availableAmenities = [
    { id: 'wifi', label: 'Free WiFi', icon: '📶' },
    { id: 'pool', label: 'Swimming Pool', icon: '🏊‍♀️' },
    { id: 'gym', label: 'Fitness Center', icon: '💪' },
    { id: 'spa', label: 'Spa & Wellness', icon: '🧘‍♀️' },
    { id: 'restaurant', label: 'Restaurant', icon: '🍽️' },
    { id: 'parking', label: 'Free Parking', icon: '🚗' },
    { id: 'ac', label: 'Air Conditioning', icon: '❄️' },
    { id: 'pets', label: 'Pet Friendly', icon: '🐕' },
    { id: 'business', label: 'Business Center', icon: '💼' },
    { id: 'room-service', label: '24/7 Room Service', icon: '🛎️' }
  ];

  const cities = [
    'All Cities',
    'New York',
    'Los Angeles', 
    'Chicago',
    'Miami',
    'San Francisco',
    'Las Vegas',
    'Boston',
    'Seattle'
  ];

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
      <div className="bg-white/95 backdrop-blur-xl rounded-3xl shadow-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
        {/* Header */}
        <div className="sticky top-0 bg-white/95 backdrop-blur-xl border-b border-secondary-200 p-6 rounded-t-3xl">
          <div className="flex items-center justify-between">
            <h2 className="text-2xl font-bold text-secondary-800">Filter Hotels</h2>
            <button
              onClick={onClose}
              className="p-2 rounded-full hover:bg-secondary-100 transition-colors"
            >
              <svg className="w-6 h-6 text-secondary-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>
        </div>

        <div className="p-6 space-y-8">
          {/* Price Range */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold text-secondary-800 flex items-center">
              <span className="mr-2">💰</span>
              Price Range (per night)
            </h3>
            <div className="space-y-4">
              <div className="flex items-center space-x-4">
                <div className="flex-1">
                  <label className="block text-sm font-medium text-secondary-600 mb-2">Min Price</label>
                  <input
                    type="range"
                    min="0"
                    max="20000"
                    step="500"
                    value={localFilters.priceRange[0]}
                    onChange={(e) => setLocalFilters(prev => ({
                      ...prev,
                      priceRange: [parseInt(e.target.value), prev.priceRange[1]]
                    }))}
                    className="w-full h-2 bg-secondary-200 rounded-lg appearance-none cursor-pointer slider"
                  />
                  <div className="text-sm text-secondary-500 mt-1">₹{localFilters.priceRange[0]}</div>
                </div>
                <div className="flex-1">
                  <label className="block text-sm font-medium text-secondary-600 mb-2">Max Price</label>
                  <input
                    type="range"
                    min="0"
                    max="20000"
                    step="500"
                    value={localFilters.priceRange[1]}
                    onChange={(e) => setLocalFilters(prev => ({
                      ...prev,
                      priceRange: [prev.priceRange[0], parseInt(e.target.value)]
                    }))}
                    className="w-full h-2 bg-secondary-200 rounded-lg appearance-none cursor-pointer slider"
                  />
                  <div className="text-sm text-secondary-500 mt-1">₹{localFilters.priceRange[1]}</div>
                </div>
              </div>
              <div className="bg-gradient-to-r from-primary-100 to-accent-100 p-4 rounded-xl">
                <div className="text-center text-secondary-700 font-medium">
                  ₹{localFilters.priceRange[0]} - ₹{localFilters.priceRange[1]} per night
                </div>
              </div>
            </div>
          </div>

          {/* Rating */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold text-secondary-800 flex items-center">
              <span className="mr-2">⭐</span>
              Minimum Rating
            </h3>
            <div className="flex space-x-3">
              {[0, 1, 2, 3, 4, 5].map((rating) => (
                <button
                  key={rating}
                  onClick={() => setLocalFilters(prev => ({ ...prev, rating }))}
                  className={`flex items-center space-x-1 px-4 py-2 rounded-xl font-medium transition-all duration-300 ${
                    localFilters.rating === rating
                      ? 'bg-gradient-to-r from-primary-500 to-accent-500 text-white shadow-lg scale-105'
                      : 'bg-white/80 text-secondary-600 hover:bg-secondary-100 border border-secondary-200'
                  }`}
                >
                  <span>{rating === 0 ? 'Any' : `${rating}+`}</span>
                  {rating > 0 && <span className="text-yellow-400">★</span>}
                </button>
              ))}
            </div>
          </div>

          {/* Location */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold text-secondary-800 flex items-center">
              <span className="mr-2">📍</span>
              Location
            </h3>
            <select
              value={localFilters.location}
              onChange={(e) => setLocalFilters(prev => ({ ...prev, location: e.target.value }))}
              className="w-full bg-white/80 backdrop-blur-sm border border-secondary-200 rounded-xl px-4 py-3 focus:ring-2 focus:ring-primary-500 focus:border-transparent outline-none font-medium text-secondary-700"
            >
              {cities.map((city) => (
                <option key={city} value={city === 'All Cities' ? '' : city}>
                  {city}
                </option>
              ))}
            </select>
          </div>

          {/* Amenities */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold text-secondary-800 flex items-center">
              <span className="mr-2">🏨</span>
              Amenities
            </h3>
            <div className="grid grid-cols-2 gap-3">
              {availableAmenities.map((amenity) => (
                <button
                  key={amenity.id}
                  onClick={() => toggleAmenity(amenity.id)}
                  className={`flex items-center space-x-3 p-3 rounded-xl font-medium transition-all duration-300 text-left ${
                    localFilters.amenities.includes(amenity.id)
                      ? 'bg-gradient-to-r from-primary-500 to-accent-500 text-white shadow-lg'
                      : 'bg-white/80 text-secondary-600 hover:bg-secondary-100 border border-secondary-200'
                  }`}
                >
                  <span className="text-lg">{amenity.icon}</span>
                  <span className="text-sm">{amenity.label}</span>
                  {localFilters.amenities.includes(amenity.id) && (
                    <svg className="w-4 h-4 ml-auto" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                  )}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="sticky bottom-0 bg-white/95 backdrop-blur-xl border-t border-secondary-200 p-6 rounded-b-3xl">
          <div className="flex space-x-4">
            <button
              onClick={handleClearFilters}
              className="flex-1 px-6 py-3 border border-secondary-300 rounded-xl font-medium text-secondary-700 hover:bg-secondary-50 transition-all duration-300"
            >
              Clear All
            </button>
            <button
              onClick={handleApplyFilters}
              className="flex-1 px-6 py-3 bg-gradient-to-r from-primary-600 to-accent-600 text-white rounded-xl font-medium shadow-lg hover:shadow-xl hover:scale-105 transition-all duration-300"
            >
              Apply Filters
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default FilterModal;