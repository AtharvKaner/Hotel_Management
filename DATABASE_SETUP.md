# MySQL Database Setup Guide

## Prerequisites
- MySQL Server 5.7 or higher installed
- Node.js 14+ and npm installed
- MySQL root access or a user with CREATE DATABASE privileges

## Step 1: Database Configuration

### 1.1 Update Backend Environment Variables
Edit `backend/.env` file and update with your MySQL credentials:

```env
PORT=5000
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=your_actual_mysql_password_here
DB_NAME=hotel_management_system
```

**Important:** Replace `your_actual_mysql_password_here` with your actual MySQL root password.

## Step 2: Initialize Database

### 2.1 Create Database and Tables
You have two options:

#### Option A: Using MySQL Command Line
```bash
# Login to MySQL
mysql -u root -p

# Run the schema file
source d:/hotel management/project/project/backend/database/schema.sql

# Exit MySQL
exit;
```

#### Option B: Using MySQL Workbench
1. Open MySQL Workbench
2. Connect to your MySQL server
3. File → Open SQL Script → Select `backend/database/schema.sql`
4. Click Execute (⚡ icon)

### 2.2 Verify Database Creation
```sql
-- Login to MySQL and run:
USE hotel_management_system;

-- Check tables
SHOW TABLES;

-- Should show:
-- +--------------------------------------+
-- | Tables_in_hotel_management_system    |
-- +--------------------------------------+
-- | Booking                              |
-- | Customer                             |
-- | Hotel                                |
-- | Payment                              |
-- | Room                                 |
-- | Wishlist                             |
-- +--------------------------------------+

-- Check sample data
SELECT * FROM Hotel;
SELECT * FROM Room;
```

## Step 3: Install Dependencies

### 3.1 Backend Dependencies
```powershell
cd backend
npm install
```

This will install:
- express: Web framework
- cors: Cross-origin resource sharing
- body-parser: Request body parsing
- dotenv: Environment variables
- uuid: Unique ID generation
- mysql2: MySQL database driver

### 3.2 Frontend Dependencies
```powershell
cd ..
npm install
```

## Step 4: Start the Application

### 4.1 Start Backend Server
```powershell
# From project root
cd backend
npm start
```

You should see:
```
Server is running on port 5000
MySQL Database Connected!
```

If you see connection errors:
- Verify MySQL is running
- Check credentials in `.env` file
- Ensure database exists: `SHOW DATABASES;`

### 4.2 Start Frontend Development Server
```powershell
# Open new terminal, from project root
npm run dev
```

You should see:
```
  VITE v5.x.x  ready in xxx ms

  ➜  Local:   http://localhost:5173/
  ➜  Network: use --host to expose
```

## Step 5: Test the Integration

### 5.1 Test Backend API Endpoints

#### Test Root Endpoint
```powershell
curl http://localhost:5000/
```

Expected response:
```json
{
  "message": "Hotel Management API - MySQL Database Integrated",
  "version": "2.0.0",
  "database": "MySQL",
  "endpoints": {
    "hotels": "/api/hotels",
    "bookings": "/api/bookings",
    "wishlist": "/api/wishlist",
    "customers": "/api/customers"
  }
}
```

#### Test Hotels Endpoint
```powershell
curl http://localhost:5000/api/hotels
```

Should return array of hotels from database.

#### Test Customers Endpoint
```powershell
curl http://localhost:5000/api/customers
```

### 5.2 Test Frontend
1. Open browser: `http://localhost:5173/`
2. You should see hotels loaded from MySQL database
3. Try searching/filtering hotels
4. Try booking a hotel (creates customer automatically)
5. Try adding hotels to wishlist

## Database Schema Overview

### Tables and Relationships

```
Hotel (1) ----< (N) Room
  |
  |
  +----< (N) Booking >---- (1) Customer
  |                            |
  |                            |
  +----< (N) Wishlist >--------+
```

### Key Tables:

#### Hotel Table
- `hotel_id` (INT, PK, AUTO_INCREMENT)
- `name`, `location`, `description`
- `price_per_night` (DECIMAL)
- `rating` (DECIMAL)
- `amenities` (JSON string)
- `image_url`

#### Room Table
- `room_id` (INT, PK, AUTO_INCREMENT)
- `hotel_id` (FK → Hotel)
- `room_number`, `room_type`
- `status` (available/occupied/maintenance)

#### Customer Table
- `customer_id` (INT, PK, AUTO_INCREMENT)
- `name`, `email` (UNIQUE), `phone`

#### Booking Table
- `booking_id` (INT, PK, AUTO_INCREMENT)
- `booking_number` (VARCHAR, UNIQUE)
- `hotel_id` (FK → Hotel)
- `customer_id` (FK → Customer)
- `check_in_date`, `check_out_date`
- `status` (pending/confirmed/cancelled/completed)

#### Wishlist Table
- `wishlist_id` (INT, PK, AUTO_INCREMENT)
- `customer_id` (FK → Customer)
- `hotel_id` (FK → Hotel)

## Common Issues and Solutions

### Issue 1: "Access denied for user"
**Solution:** Check MySQL credentials in `backend/.env`
```powershell
# Test MySQL connection
mysql -u root -p
```

### Issue 2: "Database does not exist"
**Solution:** Run the schema.sql file to create database
```sql
mysql -u root -p < backend/database/schema.sql
```

### Issue 3: "Port 5000 already in use"
**Solution:** Change port in `backend/.env`
```env
PORT=5001
```
Also update frontend API base URL in `src/services/api.js`

### Issue 4: "Cannot connect to MySQL"
**Solution:** Ensure MySQL server is running
```powershell
# Windows - Check MySQL service
Get-Service MySQL*
```

### Issue 5: Frontend shows no hotels
**Solution:** 
1. Check backend is running: `http://localhost:5000/api/hotels`
2. Check browser console for errors
3. Verify database has sample data: `SELECT * FROM Hotel;`

## API Endpoints Reference

### Hotels
- `GET /api/hotels` - Get all hotels (with filters)
- `GET /api/hotels/:id` - Get hotel by ID
- `POST /api/hotels` - Create new hotel
- `PUT /api/hotels/:id` - Update hotel
- `DELETE /api/hotels/:id` - Delete hotel
- `GET /api/hotels/:id/rooms` - Get hotel rooms
- `GET /api/hotels/:id/availability` - Check availability

### Bookings
- `GET /api/bookings` - Get all bookings
- `GET /api/bookings/:id` - Get booking by ID
- `POST /api/bookings` - Create booking (auto-creates customer)
- `PUT /api/bookings/:id` - Update booking
- `DELETE /api/bookings/:id` - Cancel booking
- `GET /api/bookings/user/:email` - Get user bookings

### Wishlist
- `GET /api/wishlist?email=user@example.com` - Get user wishlist
- `POST /api/wishlist` - Add to wishlist
- `DELETE /api/wishlist/:hotelId?email=user@example.com` - Remove from wishlist
- `DELETE /api/wishlist/clear?email=user@example.com` - Clear wishlist

### Customers
- `GET /api/customers` - Get all customers
- `GET /api/customers/:id` - Get customer by ID
- `GET /api/customers/email/:email` - Get customer by email
- `POST /api/customers` - Create customer
- `PUT /api/customers/:id` - Update customer
- `DELETE /api/customers/:id` - Delete customer
- `GET /api/customers/:id/bookings` - Get customer bookings

## Production Deployment Checklist

- [ ] Change MySQL password from default
- [ ] Update `DB_PASSWORD` in `.env`
- [ ] Create separate MySQL user with limited privileges
- [ ] Enable MySQL connection pooling (already configured)
- [ ] Set up proper error logging
- [ ] Configure CORS for production domain
- [ ] Use environment-specific `.env` files
- [ ] Set up database backups
- [ ] Add input validation and sanitization
- [ ] Implement authentication/authorization
- [ ] Use HTTPS for API calls
- [ ] Set up monitoring and alerts

## Maintenance

### Backup Database
```bash
mysqldump -u root -p hotel_management_system > backup_$(date +%Y%m%d).sql
```

### Restore Database
```bash
mysql -u root -p hotel_management_system < backup_20240101.sql
```

### View Database Logs
```sql
-- Check recent bookings
SELECT b.booking_number, h.name, c.email, b.status, b.created_at
FROM Booking b
JOIN Hotel h ON b.hotel_id = h.hotel_id
JOIN Customer c ON b.customer_id = c.customer_id
ORDER BY b.created_at DESC
LIMIT 10;
```

## Support
For issues or questions:
1. Check MySQL connection: `mysql -u root -p`
2. Check backend logs in terminal
3. Check browser console for frontend errors
4. Review this guide for common solutions
