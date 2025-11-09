# Quick Start Guide - MySQL Integration

## 🚀 Quick Setup (5 minutes)

### 1. Configure Database Connection
Edit `backend/.env`:
```env
DB_PASSWORD=your_mysql_password
```

### 2. Create Database
```bash
mysql -u root -p < backend/database/schema.sql
```

### 3. Install & Run
```bash
# Backend
cd backend
npm install
npm start

# Frontend (new terminal)
cd ..
npm run dev
```

### 4. Test
- Backend API: http://localhost:5000/
- Frontend: http://localhost:5173/

---

## 📝 Key Changes from In-Memory to MySQL

### Backend Changes:
- ✅ Added `mysql2` package for database connectivity
- ✅ Created `backend/config/database.js` - Connection pool
- ✅ Created `backend/database/schema.sql` - Database schema
- ✅ Updated all routes to use SQL queries instead of JSON
- ✅ Added `backend/routes/customers.js` - New customer endpoints
- ✅ Implemented database transactions for bookings
- ✅ Auto-create customers during booking process

### Frontend Changes:
- ✅ Updated `src/services/api.js`:
  - Wishlist now uses email instead of userId
  - Added `customerAPI` for customer management
  - Updated API calls to match MySQL response structure

### Database Structure:
```
Tables: Hotel, Room, Customer, Booking, Payment, Wishlist
Connection: Pool of 10 connections
Driver: mysql2/promise (async/await support)
```

---

## 🔑 Important Field Mappings

### Hotels:
- Frontend: `id` → Database: `hotel_id`
- Frontend: `price` → Database: `price_per_night`
- Database: `amenities` stored as JSON string

### Bookings:
- Auto-generates unique `booking_number`
- Creates customer if email doesn't exist
- Updates room status on booking/cancellation
- Uses database transactions (all-or-nothing)

### Wishlist:
- Uses email to identify user (not userId)
- Prevents duplicate entries
- Auto-creates customer if needed

---

## 🛠️ Development Commands

```bash
# Backend
npm start              # Start Express server (port 5000)
npm run dev            # Start with nodemon (auto-reload)

# Frontend
npm run dev            # Start Vite dev server (port 5173)
npm run build          # Build for production
npm run preview        # Preview production build

# Database
mysql -u root -p                              # Connect to MySQL
USE hotel_management_system;                  # Switch to database
SHOW TABLES;                                  # List all tables
SELECT * FROM Hotel;                          # View hotels
SELECT * FROM Booking;                        # View bookings
```

---

## 🐛 Quick Troubleshooting

| Problem | Solution |
|---------|----------|
| Can't connect to DB | Check MySQL is running, verify `.env` password |
| Port 5000 in use | Change `PORT` in `backend/.env` |
| No hotels showing | Check backend logs, verify sample data in database |
| CORS errors | Backend already configured for CORS |
| Booking fails | Check room availability, ensure customer email is valid |

---

## 📚 API Quick Reference

### Most Used Endpoints:

```bash
# Get all hotels with filters
GET /api/hotels?location=Paris&minPrice=100&maxPrice=500&sortBy=price_asc

# Get specific hotel
GET /api/hotels/1

# Create booking (auto-creates customer)
POST /api/bookings
{
  "hotelId": 1,
  "guestName": "John Doe",
  "guestEmail": "john@example.com",
  "checkIn": "2024-06-01",
  "checkOut": "2024-06-05",
  "guests": 2,
  "totalPrice": 800.00
}

# Get user wishlist
GET /api/wishlist?email=john@example.com

# Add to wishlist
POST /api/wishlist
{
  "email": "john@example.com",
  "hotel_id": 1
}
```

---

## 🔐 Database Security Notes

- ⚠️ Change default MySQL password
- ✅ Connection pool limits concurrent connections
- ✅ Uses parameterized queries (prevents SQL injection)
- ✅ Email uniqueness enforced
- ⚠️ TODO: Add authentication middleware
- ⚠️ TODO: Encrypt sensitive customer data

---

## 📊 Sample Data Included

The `schema.sql` file includes:
- 8 sample hotels (Paris, Tokyo, New York, etc.)
- Multiple rooms per hotel
- Ready to test immediately after setup

---

## 🎯 Next Steps for Production

1. Add user authentication (JWT tokens)
2. Implement payment processing
3. Add email notifications
4. Set up database backups
5. Add rate limiting
6. Implement logging system
7. Add API documentation (Swagger)
8. Set up monitoring (e.g., PM2)

---

For detailed setup instructions, see `DATABASE_SETUP.md`
