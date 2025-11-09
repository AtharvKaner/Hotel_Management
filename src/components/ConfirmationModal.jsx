function ConfirmationModal({ booking, onClose }) {
  return (
    <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-50 p-4 animate-fade-in">
      <div className="bg-white/95 backdrop-blur-md rounded-3xl shadow-2xl max-w-lg w-full border border-white/20 animate-scale-in">
        <div className="p-10 text-center">
          {/* Success Icon with Animation */}
          <div className="relative mb-8">
            <div className="absolute inset-0 bg-gradient-to-r from-success-400 to-primary-500 rounded-full blur-xl opacity-60 animate-pulse-slow"></div>
            <div className="relative w-20 h-20 bg-gradient-to-r from-success-500 to-success-600 rounded-full flex items-center justify-center mx-auto shadow-2xl animate-bounce-gentle">
              <svg className="w-10 h-10 text-white animate-scale-in" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
              </svg>
            </div>
          </div>

          <h2 className="text-3xl font-display font-bold gradient-text mb-3">Booking Confirmed!</h2>
          <p className="text-secondary-600 text-lg mb-8 leading-relaxed">
            🎉 Your luxurious escape awaits! We've sent all the details to your email.
          </p>

          {/* Booking Details Card */}
          <div className="bg-gradient-to-r from-primary-50 via-accent-50 to-primary-50 border border-primary-200 rounded-2xl p-6 mb-8 text-left shadow-lg animate-slide-up">
            <h3 className="font-display font-bold text-xl text-secondary-900 mb-4 flex items-center space-x-2">
              <svg className="w-6 h-6 text-primary-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
              </svg>
              <span>{booking.hotel.name}</span>
            </h3>
            
            <div className="space-y-3 text-sm">
              <div className="flex justify-between items-center py-2 border-b border-primary-100/50">
                <span className="text-secondary-600 font-medium flex items-center space-x-2">
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                  </svg>
                  <span>Guest:</span>
                </span>
                <span className="font-bold text-secondary-900">{booking.firstName} {booking.lastName}</span>
              </div>
              
              <div className="flex justify-between items-center py-2 border-b border-primary-100/50">
                <span className="text-secondary-600 font-medium flex items-center space-x-2">
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 12a4 4 0 10-8 0 4 4 0 008 0zm0 0v1.5a2.5 2.5 0 005 0V12a9 9 0 10-9 9m4.5-1.206a8.959 8.959 0 01-4.5 1.207" />
                  </svg>
                  <span>Email:</span>
                </span>
                <span className="font-bold text-secondary-900">{booking.email}</span>
              </div>
              
              <div className="flex justify-between items-center py-2 border-b border-primary-100/50">
                <span className="text-secondary-600 font-medium flex items-center space-x-2">
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3a1 1 0 011-1h6a1 1 0 011 1v4h3a1 1 0 011 1v8a1 1 0 01-1 1H5a1 1 0 01-1-1V8a1 1 0 011-1h3z" />
                  </svg>
                  <span>Check-in:</span>
                </span>
                <span className="font-bold text-secondary-900">{new Date(booking.checkIn).toLocaleDateString()}</span>
              </div>
              
              <div className="flex justify-between items-center py-2 border-b border-primary-100/50">
                <span className="text-secondary-600 font-medium flex items-center space-x-2">
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3a1 1 0 011-1h6a1 1 0 011 1v4h3a1 1 0 011 1v8a1 1 0 01-1 1H5a1 1 0 01-1-1V8a1 1 0 011-1h3z" />
                  </svg>
                  <span>Check-out:</span>
                </span>
                <span className="font-bold text-secondary-900">{new Date(booking.checkOut).toLocaleDateString()}</span>
              </div>
              
              <div className="flex justify-between items-center py-2">
                <span className="text-secondary-600 font-medium flex items-center space-x-2">
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197m13.5-9a2.5 2.5 0 11-5 0 2.5 2.5 0 015 0z" />
                  </svg>
                  <span>Guests:</span>
                </span>
                <span className="font-bold text-secondary-900">{booking.guests}</span>
              </div>
            </div>
          </div>

          {/* Email Notification */}
          <div className="bg-gradient-to-r from-accent-50 to-primary-50 border border-accent-200 rounded-xl p-4 mb-8 animate-slide-up animate-stagger-2">
            <div className="flex items-center justify-center space-x-2 text-accent-700">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 4.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
              </svg>
              <span className="font-semibold">Confirmation email sent to {booking.email}</span>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="space-y-4">
            <button
              onClick={onClose}
              className="group w-full relative overflow-hidden bg-gradient-to-r from-success-600 to-primary-700 hover:from-success-700 hover:to-primary-800 text-white font-bold py-4 rounded-xl shadow-2xl hover:shadow-success-500/25 transform hover:scale-105 transition-all duration-300"
            >
              <span className="relative z-10 flex items-center justify-center space-x-2">
                <svg className="w-5 h-5 transform group-hover:rotate-12 transition-transform duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
                <span>Perfect! Take me back</span>
              </span>
              <div className="absolute inset-0 bg-gradient-to-r from-accent-600 to-success-700 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
            </button>
            
            <button className="w-full text-secondary-600 hover:text-primary-600 font-medium transition-colors duration-300 flex items-center justify-center space-x-2">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8.684 13.342C8.886 12.938 9 12.482 9 12c0-.482-.114-.938-.316-1.342m0 2.684a3 3 0 110-2.684m0 2.684l6.632 3.316m-6.632-6l6.632-3.316m0 0a3 3 0 105.367-2.684 3 3 0 00-5.367 2.684zm0 9.316a3 3 0 105.367 2.684 3 3 0 00-5.367-2.684z" />
              </svg>
              <span>Share booking details</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default ConfirmationModal;
