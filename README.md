# 🏨 Hotel Management System

A full-stack hotel booking and management system with **MySQL database integration**. Built with React, Node.js, Express, and MySQL.

![Version](https://img.shields.io/badge/version-2.0.0-blue)
![Database](https://img.shields.io/badge/database-MySQL-orange)
![Frontend](https://img.shields.io/badge/frontend-React-61dafb)
![Backend](https://img.shields.io/badge/backend-Node.js-green)

---

## ✨ Features

### 🏨 Hotel Management
- Browse hotels with beautiful card layouts
- Search hotels by location
- Filter by price range, rating, and amenities
- Sort by price or rating
- View detailed hotel information
- Check room availability

### 📅 Booking System
- Real-time booking creation
- Automatic customer creation
- Database transactions (ensures data consistency)
- Booking status tracking (pending, confirmed, cancelled, completed)
- View booking history by email
- Room status auto-update (available ↔ occupied)

### ❤️ Wishlist
- Add/remove hotels to personal wishlist
- Wishlist persists in database
- Email-based wishlist management
- View all favorite hotels

### 👥 Customer Management
- Auto-create customers on first booking
- Customer CRUD operations
- Email-based customer lookup
- Booking history per customer
- Email uniqueness validation

### 🗄️ Database Features
- **6 related tables**: Hotel, Room, Customer, Booking, Payment, Wishlist
- **Connection pooling**: Max 10 concurrent connections
- **Transactions**: Booking creation uses database transactions
- **Foreign keys**: Maintains referential integrity
- **Indexes**: Optimized queries on location, price, rating, dates
- **Sample data**: 8 hotels and 24 rooms pre-loaded

---

## 🛠️ Tech Stack

### Frontend
- **React 18.3.1** - UI framework
- **Vite 5.4.11** - Build tool & dev server
- **Tailwind CSS 3.4.0** - Utility-first CSS
- **React Router DOM 7.9.5** - Client-side routing
- **Fetch API** - HTTP requests

### Backend
- **Node.js** - Runtime environment
- **Express 4.18.2** - Web framework
- **mysql2 3.11.5** - MySQL driver with Promise support
- **CORS 2.8.5** - Cross-origin resource sharing
- **dotenv 16.3.1** - Environment variables
- **uuid 9.0.1** - Unique ID generation

### Database
- **MySQL 5.7+** - Relational database
- **Connection pooling** - Efficient connection management
- **Prepared statements** - SQL injection prevention
- **Transactions** - ACID compliance

---

## 📦 Quick Start

### Prerequisites
✅ MySQL Server 5.7+ installed and running  
✅ Node.js 14+ and npm installed  
✅ MySQL root password  

### 🚀 5-Minute Setup

1. **Configure database password**
```bash
# Edit backend/.env
DB_PASSWORD=your_mysql_password
```

2. **Create MySQL database**
```bash
mysql -u root -p < backend/database/schema.sql
```

3. **Install dependencies**
```bash
# Backend
cd backend
npm install

# Frontend
cd ..
npm install
```

4. **Start application**
```bash
# Terminal 1 - Backend
cd backend
npm start

# Terminal 2 - Frontend
npm run dev
```

5. **Access application**
- Frontend: http://localhost:5173/
- Backend API: http://localhost:5000/

📖 **For detailed setup instructions, see [SETUP_CHECKLIST.md](SETUP_CHECKLIST.md)**

---

## 📁 Project Structure

```
project/
├── frontend/
│   ├── src/
│   │   ├── components/       # React components
│   │   ├── services/         # API client
│   │   ├── App.jsx          # Main app component
│   │   └── main.jsx         # Entry point
│   └── package.json
│
├── backend/
│   ├── config/
│   │   └── database.js       # MySQL connection pool
│   ├── routes/
│   │   ├── hotels.js         # Hotel endpoints
│   │   ├── bookings.js       # Booking endpoints
│   │   ├── wishlist.js       # Wishlist endpoints
│   │   └── customers.js      # Customer endpoints
│   ├── database/
│   │   └── schema.sql        # Database schema
│   ├── server.js             # Express server
│   ├── .env                  # Environment variables
│   └── package.json
│
└── Documentation/
    ├── SETUP_CHECKLIST.md    # Step-by-step setup guide
    ├── DATABASE_SETUP.md     # Detailed database setup
    ├── QUICK_START.md        # Quick reference
    ├── ARCHITECTURE.md       # System architecture
    └── INTEGRATION_COMPLETE.md # Feature overview
```

---

## 🔌 API Endpoints

### Hotels
```
GET    /api/hotels                  - Get all hotels (with filters)
GET    /api/hotels/:id              - Get hotel by ID
POST   /api/hotels                  - Create hotel
PUT    /api/hotels/:id              - Update hotel
DELETE /api/hotels/:id              - Delete hotel
GET    /api/hotels/:id/rooms        - Get hotel rooms
GET    /api/hotels/:id/availability - Check availability
```

### Bookings
```
GET    /api/bookings              - Get all bookings
GET    /api/bookings/:id          - Get booking by ID
POST   /api/bookings              - Create booking
PUT    /api/bookings/:id          - Update booking
DELETE /api/bookings/:id          - Cancel booking
GET    /api/bookings/user/:email  - Get user bookings
```

### Wishlist
```
GET    /api/wishlist?email=...         - Get user wishlist
POST   /api/wishlist                   - Add to wishlist
DELETE /api/wishlist/:id?email=...    - Remove from wishlist
DELETE /api/wishlist/clear?email=...  - Clear wishlist
```

### Customers
```
GET    /api/customers              - Get all customers
GET    /api/customers/:id          - Get customer by ID
GET    /api/customers/email/:email - Get customer by email
POST   /api/customers              - Create customer
PUT    /api/customers/:id          - Update customer
DELETE /api/customers/:id          - Delete customer
GET    /api/customers/:id/bookings - Get customer bookings
```

---

## 🗄️ Database Schema

```sql
Hotel (hotel_id, name, location, price_per_night, rating, amenities)
  ↓ 1:N
Room (room_id, hotel_id, room_number, room_type, status)

Customer (customer_id, name, email, phone)
  ↓ 1:N
Booking (booking_id, hotel_id, customer_id, check_in, check_out, status)
  ↓ 1:N
Payment (payment_id, booking_id, amount, payment_method, status)

Wishlist (wishlist_id, customer_id, hotel_id)
```

---

## 🧪 Testing

### Test Backend API
```bash
# Health check
curl http://localhost:5000/

# Get hotels
curl http://localhost:5000/api/hotels

# Create booking
curl -X POST http://localhost:5000/api/bookings \
  -H "Content-Type: application/json" \
  -d '{
    "hotelId": 1,
    "guestName": "John Doe",
    "guestEmail": "john@example.com",
    "checkIn": "2024-06-01",
    "checkOut": "2024-06-05",
    "guests": 2,
    "totalPrice": 800.00
  }'
```

---

## 🔐 Security Features

✅ **SQL Injection Prevention** - Parameterized queries  
✅ **Connection Pooling** - Prevents connection exhaustion  
✅ **CORS Configured** - Secure cross-origin requests  
✅ **Email Validation** - Unique constraint enforced  
✅ **Foreign Keys** - Data integrity maintained  
✅ **Transactions** - All-or-nothing operations  

---

## 📚 Documentation

- **[SETUP_CHECKLIST.md](SETUP_CHECKLIST.md)** - Complete setup checklist with verification steps
- **[DATABASE_SETUP.md](DATABASE_SETUP.md)** - Detailed database setup and troubleshooting
- **[QUICK_START.md](QUICK_START.md)** - Quick reference for developers
- **[ARCHITECTURE.md](ARCHITECTURE.md)** - System architecture and data flow diagrams
- **[INTEGRATION_COMPLETE.md](INTEGRATION_COMPLETE.md)** - Feature list and API reference

---

## 🐛 Troubleshooting

| Problem | Solution |
|---------|----------|
| Backend won't start | Check MySQL is running, verify password in `.env` |
| "Database not found" | Run `schema.sql`: `mysql -u root -p < backend/database/schema.sql` |
| No hotels showing | Check backend logs, verify sample data: `SELECT * FROM Hotel;` |
| Port already in use | Change `PORT` in `backend/.env` |
| CORS errors | Backend already configured, check API_BASE_URL in frontend |

See [DATABASE_SETUP.md](DATABASE_SETUP.md) for detailed troubleshooting.

---

## 📄 License

This project is licensed under the MIT License.

---

**Version:** 2.0.0 (MySQL Integration)  
**Status:** Production Ready  

🎉 **Ready to start? Follow the [SETUP_CHECKLIST.md](SETUP_CHECKLIST.md)!**
