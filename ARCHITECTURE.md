# System Architecture Overview

## Application Stack

```
┌─────────────────────────────────────────────────────────────┐
│                         Frontend                            │
│  React + Vite + Tailwind CSS + React Router DOM            │
│                    (Port 5173)                              │
│                                                              │
│  Components:                                                 │
│  • Header, SearchBar, HotelCard, HotelDetails              │
│  • BookingModal, WishlistModal, FilterModal                │
│                                                              │
│  Services: api.js                                           │
│  • hotelAPI, bookingAPI, wishlistAPI, customerAPI          │
└──────────────────────┬──────────────────────────────────────┘
                       │
                       │ HTTP REST API
                       │ (http://localhost:5000/api)
                       │
┌──────────────────────┴──────────────────────────────────────┐
│                        Backend                              │
│         Node.js + Express + mysql2                         │
│                    (Port 5000)                              │
│                                                              │
│  Routes:                                                     │
│  • /api/hotels      - Hotel management                     │
│  • /api/bookings    - Booking with transactions           │
│  • /api/wishlist    - Wishlist management                  │
│  • /api/customers   - Customer CRUD                        │
│                                                              │
│  Database Connection Pool: mysql2/promise                   │
│  • Max 10 connections                                       │
│  • Auto-reconnect enabled                                   │
└──────────────────────┬──────────────────────────────────────┘
                       │
                       │ MySQL Protocol
                       │ (localhost:3306)
                       │
┌──────────────────────┴──────────────────────────────────────┐
│                    MySQL Database                           │
│              hotel_management_system                        │
│                                                              │
│  Tables:                                                     │
│  ┌────────┐  ┌────────┐  ┌──────────┐  ┌──────────┐       │
│  │ Hotel  │  │  Room  │  │ Customer │  │ Booking  │       │
│  └───┬────┘  └───┬────┘  └────┬─────┘  └────┬─────┘       │
│      │           │             │              │             │
│      └───────────┴─────────────┴──────────────┘             │
│                      │                                       │
│               ┌──────┴────────┐                             │
│               │               │                              │
│          ┌────┴────┐    ┌─────┴─────┐                      │
│          │ Payment │    │ Wishlist  │                      │
│          └─────────┘    └───────────┘                       │
└─────────────────────────────────────────────────────────────┘
```

## Data Flow Diagrams

### 1. Hotel Search Flow
```
User Input (SearchBar)
        ↓
    Frontend
        ↓
GET /api/hotels?location=Paris&minPrice=100
        ↓
    Backend (hotels.js)
        ↓
SELECT * FROM Hotel WHERE location LIKE '%Paris%' AND price_per_night >= 100
        ↓
    MySQL Database
        ↓
[{hotel_id: 1, name: "Hotel Paris", ...}]
        ↓
    Backend (parse amenities JSON)
        ↓
    Frontend (display HotelCard components)
        ↓
    User sees filtered hotels
```

### 2. Booking Creation Flow (with Transaction)
```
User fills BookingModal
        ↓
POST /api/bookings
{hotelId, guestName, guestEmail, checkIn, checkOut, guests, totalPrice}
        ↓
Backend (bookings.js)
        ↓
START TRANSACTION
        ↓
Check if customer exists (by email)
        ↓
   Yes ─────────────────┐         No
    │                   │          │
    │              Get customer    │
    │              ID              │
    │                   │          │
    │                   │     INSERT INTO Customer
    │                   │     (name, email)
    │                   │          │
    │                   └──────────┘
    │                        │
    └────────────────────────┘
                             │
                    Generate booking_number
                             │
                INSERT INTO Booking
                (booking_number, hotel_id, customer_id, ...)
                             │
                UPDATE Room SET status='occupied'
                WHERE hotel_id=? AND status='available' LIMIT 1
                             │
                        COMMIT
                             ↓
                    Return booking data
                             ↓
                    Frontend shows success
```

### 3. Wishlist Flow
```
User clicks "Add to Wishlist"
        ↓
POST /api/wishlist
{email: "user@example.com", hotel_id: 1}
        ↓
Backend (wishlist.js)
        ↓
Find or create customer by email
        ↓
Check if already in wishlist:
SELECT * FROM Wishlist WHERE customer_id=? AND hotel_id=?
        ↓
Not exists ────────────── Exists
    │                        │
INSERT INTO Wishlist         │
(customer_id, hotel_id)      │
    │                        │
    └────────────────────────┘
                │
        Return wishlist items
        (with JOIN to Hotel table)
                ↓
        Frontend updates UI
```

## Database Relationships

```
┌─────────────────────┐
│       Hotel         │
│ ─────────────────── │
│ hotel_id (PK)       │
│ name                │
│ location            │
│ price_per_night     │
│ rating              │
│ amenities (JSON)    │
└──────────┬──────────┘
           │
           │ 1:N
           │
┌──────────┴──────────┐
│        Room         │
│ ─────────────────── │
│ room_id (PK)        │
│ hotel_id (FK)       │◄──────┐
│ room_number         │       │
│ room_type           │       │
│ status              │       │
└─────────────────────┘       │
                              │
┌─────────────────────┐       │
│      Customer       │       │
│ ─────────────────── │       │
│ customer_id (PK)    │       │
│ name                │       │
│ email (UNIQUE)      │       │
│ phone               │       │
└──────────┬──────────┘       │
           │                  │
           │ 1:N              │
           │                  │
┌──────────┴──────────┐       │
│      Booking        │       │
│ ─────────────────── │       │
│ booking_id (PK)     │       │
│ booking_number (UK) │       │
│ hotel_id (FK) ──────┼───────┘
│ customer_id (FK)    │
│ check_in_date       │
│ check_out_date      │
│ status              │
│ total_price         │
└──────────┬──────────┘
           │
           │ 1:N
           │
┌──────────┴──────────┐
│      Payment        │
│ ─────────────────── │
│ payment_id (PK)     │
│ booking_id (FK)     │
│ amount              │
│ payment_method      │
│ payment_status      │
└─────────────────────┘

           ┌─────────────────────┐
           │      Wishlist       │
           │ ─────────────────── │
           │ wishlist_id (PK)    │
           │ customer_id (FK) ───┼───┐
           │ hotel_id (FK) ──────┼─┐ │
           └─────────────────────┘ │ │
                                   │ │
                   ┌───────────────┘ │
                   │                 │
                   ▼                 ▼
              (Hotel)          (Customer)
```

## API Request/Response Examples

### Get Hotels with Filters
```javascript
// Request
GET /api/hotels?location=Paris&minPrice=100&maxPrice=500&sortBy=rating_desc

// Response
{
  "success": true,
  "count": 3,
  "data": [
    {
      "hotel_id": 1,
      "name": "Grand Hotel Paris",
      "location": "Paris, France",
      "price_per_night": 250.00,
      "rating": 4.8,
      "amenities": ["WiFi", "Pool", "Restaurant", "Spa"]
    }
  ]
}
```

### Create Booking
```javascript
// Request
POST /api/bookings
Content-Type: application/json

{
  "hotelId": 1,
  "guestName": "John Doe",
  "guestEmail": "john@example.com",
  "checkIn": "2024-06-01",
  "checkOut": "2024-06-05",
  "guests": 2,
  "totalPrice": 1000.00
}

// Response
{
  "success": true,
  "message": "Booking created successfully",
  "data": {
    "booking_id": 1,
    "booking_number": "BKG-1234567890-ABC",
    "hotel_id": 1,
    "customer_id": 1,
    "check_in_date": "2024-06-01",
    "check_out_date": "2024-06-05",
    "guests": 2,
    "total_price": 1000.00,
    "status": "confirmed"
  }
}
```

## Security & Performance Features

### Connection Pooling
```javascript
const pool = mysql.createPool({
  host: 'localhost',
  user: 'root',
  password: 'password',
  database: 'hotel_management_system',
  waitForConnections: true,
  connectionLimit: 10,        // Max 10 concurrent connections
  queueLimit: 0,             // Unlimited queue
  enableKeepAlive: true,     // Keep connections alive
  keepAliveInitialDelay: 0
});
```

### SQL Injection Prevention
```javascript
// ❌ VULNERABLE (not used)
const query = `SELECT * FROM Hotel WHERE name = '${userInput}'`;

// ✅ SAFE (using parameterized queries)
const query = 'SELECT * FROM Hotel WHERE name = ?';
const [results] = await db.query(query, [userInput]);
```

### Transaction Example
```javascript
const connection = await db.getConnection();
try {
  await connection.beginTransaction();
  
  // Insert booking
  const [booking] = await connection.query(
    'INSERT INTO Booking (...) VALUES (...)',
    [...]
  );
  
  // Update room status
  await connection.query(
    'UPDATE Room SET status = ? WHERE hotel_id = ?',
    ['occupied', hotelId]
  );
  
  await connection.commit();
} catch (error) {
  await connection.rollback();
  throw error;
} finally {
  connection.release();
}
```

## File Structure
```
project/
├── frontend/
│   ├── src/
│   │   ├── App.jsx
│   │   ├── main.jsx
│   │   ├── components/
│   │   │   ├── Header.jsx
│   │   │   ├── SearchBar.jsx
│   │   │   ├── HotelCard.jsx
│   │   │   ├── HotelDetails.jsx
│   │   │   ├── BookingModal.jsx
│   │   │   └── WishlistModal.jsx
│   │   └── services/
│   │       └── api.js              ← Frontend API client
│   └── package.json
│
└── backend/
    ├── server.js                   ← Express server entry
    ├── config/
    │   └── database.js             ← MySQL connection pool
    ├── routes/
    │   ├── hotels.js               ← Hotel endpoints
    │   ├── bookings.js             ← Booking endpoints (with transactions)
    │   ├── wishlist.js             ← Wishlist endpoints
    │   └── customers.js            ← Customer endpoints
    ├── database/
    │   └── schema.sql              ← Database schema + sample data
    ├── .env                        ← Environment variables
    └── package.json
```

## Performance Considerations

### Indexes Created
```sql
-- For faster hotel searches
CREATE INDEX idx_hotel_location ON Hotel(location);
CREATE INDEX idx_hotel_rating ON Hotel(rating);
CREATE INDEX idx_hotel_price ON Hotel(price_per_night);

-- For faster booking queries
CREATE INDEX idx_booking_dates ON Booking(check_in_date, check_out_date);
CREATE INDEX idx_booking_customer ON Booking(customer_id);
CREATE INDEX idx_booking_hotel ON Booking(hotel_id);

-- For faster wishlist queries
CREATE INDEX idx_wishlist_customer ON Wishlist(customer_id);
```

### Query Optimization
- Uses `LIMIT` for pagination
- JOIN only necessary tables
- WHERE clause uses indexed columns
- Connection pooling reduces overhead
- Prepared statements cached by MySQL

---

**Legend:**
- PK = Primary Key
- FK = Foreign Key
- UK = Unique Key
- 1:N = One-to-Many relationship
- N:N = Many-to-Many relationship
