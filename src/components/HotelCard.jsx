import { useNavigate } from 'react-router-dom';

function HotelCard({ hotel, onBook, onToggleWishlist, isInWishlist }) {
  const navigate = useNavigate();

  const handleCardClick = () => {
    navigate(`/hotel/${hotel.id}`);
  };

  return (
    <div 
      className="bg-white rounded border border-gray-200 overflow-hidden hover:shadow-xl transition-all duration-300 cursor-pointer transform hover:-translate-y-1"
      onClick={handleCardClick}
      title="Click to view hotel details"
    >
      <div className="relative h-48 overflow-hidden group">
        <img
          src={hotel.image}
          alt={hotel.name}
          className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-110"
        />
        
        {/* Hover Overlay */}
        <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-20 transition-all duration-300 flex items-center justify-center">
          <div className="opacity-0 group-hover:opacity-100 transition-opacity duration-300 bg-white px-4 py-2 rounded-full shadow-lg">
            <span className="text-sm font-semibold text-gray-900 flex items-center gap-2">
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
              </svg>
              View Details
            </span>
          </div>
        </div>
        
        {/* Price Badge */}
        <div className="absolute top-3 right-3 bg-blue-600 text-white px-3 py-1 rounded">
          <span className="text-sm font-semibold">₹{hotel.price}</span>
          <span className="text-xs">/night</span>
        </div>

        {/* Heart Icon */}
        <button 
          onClick={(e) => {
            e.stopPropagation();
            onToggleWishlist(hotel);
          }}
          className={`absolute top-3 left-3 p-1.5 rounded ${
            isInWishlist 
              ? 'bg-red-500 text-white' 
              : 'bg-white text-gray-600 hover:text-red-500'
          }`}
        >
          <svg className="w-4 h-4" fill={isInWishlist ? "currentColor" : "none"} stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
          </svg>
        </button>

        {/* Rating Badge */}
        <div className="absolute bottom-3 left-3 flex items-center space-x-1 bg-white px-2 py-1 rounded">
          <div className="flex items-center">
            {[...Array(5)].map((_, i) => (
              <svg 
                key={i} 
                className={`w-3 h-3 ${i < Math.floor(hotel.rating) ? 'text-yellow-400 fill-current' : 'text-gray-300'}`} 
                viewBox="0 0 20 20"
              >
                <path d="M10 15l-5.878 3.09 1.123-6.545L.489 6.91l6.572-.955L10 0l2.939 5.955 6.572.955-4.756 4.635 1.123 6.545z"/>
              </svg>
            ))}
          </div>
          <span className="text-xs font-semibold text-gray-900">{hotel.rating}</span>
        </div>
      </div>

      <div className="p-4 space-y-3">
        <h3 className="text-lg font-semibold text-gray-900 hover:text-blue-600 transition-colors">
          {hotel.name}
        </h3>

        <div className="flex items-center text-gray-600 text-sm space-x-3">
          <div className="flex items-center space-x-1">
            <svg className="w-4 h-4 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
            </svg>
            <span>{hotel.location}</span>
          </div>
          <div className="flex items-center space-x-1">
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 8h10M7 12h4m1 8l-4-4H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-3l-4 4z" />
            </svg>
            <span>({hotel.reviews})</span>
          </div>
        </div>

        <p className="text-gray-600 text-sm line-clamp-2">
          {hotel.description}
        </p>

        <div className="flex flex-wrap gap-1.5">
          {hotel.amenities.slice(0, 3).map((amenity, index) => (
            <span
              key={index}
              className="bg-blue-50 text-blue-700 px-2 py-1 rounded text-xs"
            >
              {amenity}
            </span>
          ))}
          {hotel.amenities.length > 3 && (
            <span className="bg-gray-100 text-gray-600 px-2 py-1 rounded text-xs">
              +{hotel.amenities.length - 3}
            </span>
          )}
        </div>

        <div className="flex gap-2 pt-2">
          <button
            onClick={(e) => {
              e.stopPropagation();
              navigate(`/hotel/${hotel.id}`);
            }}
            className="flex-1 bg-white border border-gray-300 hover:bg-gray-50 text-gray-700 font-medium py-2 rounded text-sm transition-colors"
          >
            View Details
          </button>
          
          <button
            onClick={(e) => {
              e.stopPropagation();
              onBook(hotel);
            }}
            className="flex-1 bg-blue-600 hover:bg-blue-700 text-white font-medium py-2 rounded text-sm transition-colors"
          >
            Book Now
          </button>
        </div>
      </div>
    </div>
  );
}

export default HotelCard;
