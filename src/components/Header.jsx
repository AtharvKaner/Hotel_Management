import { useNavigate, useLocation } from 'react-router-dom';
import { useState, useEffect } from 'react';

function Header({ wishlistCount = 0, onOpenWishlist }) {
  const navigate = useNavigate();
  const location = useLocation();
  const [user, setUser] = useState(null);

  useEffect(() => {
    // Check if user is logged in
    const checkUser = () => {
      const loggedInUser = localStorage.getItem('user');
      if (loggedInUser) {
        setUser(JSON.parse(loggedInUser));
      } else {
        setUser(null);
      }
    };
    
    checkUser();
    // Re-check when location changes (after navigation)
  }, [location]);

  const handleHomeClick = () => {
    navigate('/');
  };

  const handleLogout = () => {
    localStorage.removeItem('user');
    setUser(null);
    navigate('/');
  };

  return (
    <header className="bg-white sticky top-0 z-50 border-b border-gray-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
        <div className="flex items-center justify-between">
          <button 
            onClick={handleHomeClick}
            className="flex items-center space-x-2 hover:opacity-80 transition-opacity cursor-pointer"
          >
            <div className="bg-blue-600 p-2 rounded">
              <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
              </svg>
            </div>
            <h1 className="text-xl font-bold text-gray-900">
              LuxuryStay
            </h1>
          </button>
          
          <nav className="hidden md:flex space-x-6">
            <button 
              onClick={handleHomeClick}
              className={`font-medium ${location.pathname === '/' ? 'text-blue-600' : 'text-gray-700 hover:text-blue-600'}`}
            >
              Home
            </button>
            {user && (
              <button 
                onClick={() => navigate('/my-bookings')}
                className={`font-medium ${location.pathname === '/my-bookings' ? 'text-blue-600' : 'text-gray-700 hover:text-blue-600'}`}
              >
                My Bookings
              </button>
            )}
            {['Destinations', 'Deals', 'Contact'].map((item) => (
              <a 
                key={item}
                href="#" 
                className="text-gray-700 hover:text-blue-600 font-medium"
              >
                {item}
              </a>
            ))}
          </nav>

          <div className="flex items-center space-x-3">
            <button 
              onClick={onOpenWishlist}
              className="hidden sm:flex items-center space-x-1 text-gray-700 hover:text-blue-600 relative"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
              </svg>
              {wishlistCount > 0 && (
                <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs rounded-full px-1.5 py-0.5 min-w-[16px] text-center">
                  {wishlistCount > 99 ? '99+' : wishlistCount}
                </span>
              )}
              <span className="text-sm">Wishlist</span>
            </button>

            {/* Mobile wishlist button */}
            <button 
              onClick={onOpenWishlist}
              className="sm:hidden p-2 text-gray-700 hover:text-blue-600 relative"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
              </svg>
              {wishlistCount > 0 && (
                <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs rounded-full px-1.5 py-0.5 min-w-[14px] text-center">
                  {wishlistCount > 99 ? '99+' : wishlistCount}
                </span>
              )}
            </button>
            
            {user ? (
              <div className="flex items-center space-x-3">
                <span className="text-sm text-gray-700 hidden lg:block">
                  Welcome, <span className="font-medium">{user.username}</span>
                </span>
                <button 
                  onClick={handleLogout}
                  className="btn-primary flex items-center space-x-1"
                >
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
                  </svg>
                  <span>Logout</span>
                </button>
              </div>
            ) : (
              <button 
                onClick={() => navigate('/login')}
                className="btn-primary flex items-center space-x-1"
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                </svg>
                <span>Sign In</span>
              </button>
            )}
          </div>
        </div>
      </div>
    </header>
  );
}

export default Header;
