# Hotel Management Backend API

A RESTful API for the Hotel Management System built with Node.js and Express.

## Features

- Hotel listing and filtering
- Hotel search by location, price, rating, and amenities
- Booking management (create, read, update, cancel)
- Wishlist management
- CORS enabled for frontend integration

## Installation

1. Install dependencies:
```bash
cd backend
npm install
```

2. Create a `.env` file (already provided):
```
PORT=5000
NODE_ENV=development
```

3. Start the server:

**Development mode (with auto-reload):**
```bash
npm run dev
```

**Production mode:**
```bash
npm start
```

The server will run on `http://localhost:5000`

## API Endpoints

### Hotels

- `GET /api/hotels` - Get all hotels
  - Query params: `location`, `minPrice`, `maxPrice`, `minRating`, `amenities`, `sortBy`
  - Example: `/api/hotels?location=New York&minPrice=200&maxPrice=500&sortBy=price-low`

- `GET /api/hotels/:id` - Get single hotel by ID
- `GET /api/hotels/:id/availability` - Get hotel availability

### Bookings

- `GET /api/bookings` - Get all bookings
- `GET /api/bookings/:id` - Get single booking
- `POST /api/bookings` - Create new booking
- `PUT /api/bookings/:id` - Update booking
- `DELETE /api/bookings/:id` - Cancel booking
- `GET /api/bookings/user/:email` - Get bookings by user email

**Create Booking Body:**
```json
{
  "hotelId": 1,
  "hotelName": "The Grand Palace Hotel",
  "guestName": "John Doe",
  "guestEmail": "john@example.com",
  "guestPhone": "+1234567890",
  "checkIn": "2025-11-10",
  "checkOut": "2025-11-15",
  "guests": 2,
  "roomType": "Deluxe",
  "specialRequests": "Late check-in",
  "totalPrice": 1750
}
```

### Wishlist

- `GET /api/wishlist/:userId` - Get user's wishlist
- `POST /api/wishlist/:userId` - Add hotel to wishlist
- `DELETE /api/wishlist/:userId/:hotelId` - Remove hotel from wishlist
- `DELETE /api/wishlist/:userId` - Clear entire wishlist

## Response Format

**Success Response:**
```json
{
  "success": true,
  "data": {...}
}
```

**Error Response:**
```json
{
  "success": false,
  "message": "Error message"
}
```

## CORS

CORS is enabled for all origins. In production, configure it to accept only your frontend domain.

## Data Storage

Currently using in-memory storage for bookings and wishlists. For production:
- Integrate with MongoDB, PostgreSQL, or MySQL
- Replace in-memory arrays with database queries

## Dependencies

- **express** - Web framework
- **cors** - Enable CORS
- **body-parser** - Parse request bodies
- **dotenv** - Environment variables
- **uuid** - Generate unique IDs
- **nodemon** - Development auto-reload
