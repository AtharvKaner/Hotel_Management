# How to Run the Full Stack Application

## Backend Setup

1. Navigate to the backend folder:
```bash
cd backend
```

2. Install dependencies (already done):
```bash
npm install
```

3. Start the backend server:
```bash
npm run dev
```

The backend will run on `http://localhost:5000`

## Frontend Setup

1. Open a new terminal and navigate to the project root:
```bash
cd d:\hotel management\project\project
```

2. Install dependencies if not already installed:
```bash
npm install
```

3. Start the frontend development server:
```bash
npm run dev
```

The frontend will run on `http://localhost:5173` (or another port if 5173 is busy)

## Usage

1. Make sure both backend (port 5000) and frontend (port 5173) are running
2. Open your browser and go to the frontend URL
3. The frontend will automatically connect to the backend API

## API Integration

The frontend is configured to connect to the backend through the `/src/services/api.js` file. 

You can use the API in your components like this:

```javascript
import { hotelAPI, bookingAPI, wishlistAPI } from './services/api';

// Get all hotels
const response = await hotelAPI.getAllHotels();
const hotels = response.data;

// Create a booking
const booking = await bookingAPI.createBooking({
  hotelId: 1,
  guestName: "John Doe",
  guestEmail: "john@example.com",
  checkIn: "2025-11-10",
  checkOut: "2025-11-15",
  guests: 2
});
```

## Testing the API

You can test the API endpoints using:

1. **Browser**: Visit `http://localhost:5000` to see available endpoints
2. **Postman**: Import the endpoints and test them
3. **cURL**: Example:
```bash
curl http://localhost:5000/api/hotels
```

## Notes

- The backend uses in-memory storage, so data will be lost when the server restarts
- For production, integrate a database (MongoDB, PostgreSQL, MySQL)
- CORS is enabled for all origins in development
