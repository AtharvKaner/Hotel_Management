# 🎯 Setup Checklist - MySQL Integration

Use this checklist to set up your hotel management system with MySQL database.

---

## ✅ Pre-Setup Verification

- [ ] MySQL Server 5.7+ is installed on your system
- [ ] Node.js 14+ and npm are installed
- [ ] You have MySQL root password
- [ ] Ports 3306 (MySQL), 5000 (Backend), 5173 (Frontend) are available
- [ ] You can access MySQL command line or MySQL Workbench

**Verify MySQL is running:**
```powershell
Get-Service MySQL*
```

---

## 📝 Step 1: Configure Environment

### 1.1 Update Database Password
- [ ] Open `backend/.env` file
- [ ] Replace `your_password` with your actual MySQL root password
- [ ] Save the file

```env
# backend/.env
PORT=5000
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=YOUR_ACTUAL_PASSWORD_HERE  ← Change this!
DB_NAME=hotel_management_system
```

---

## 🗄️ Step 2: Create MySQL Database

### 2.1 Run Schema File

**Option A: Using Command Line**
- [ ] Open PowerShell/Command Prompt
- [ ] Navigate to project directory
- [ ] Run command:
```powershell
mysql -u root -p < backend/database/schema.sql
```
- [ ] Enter your MySQL password when prompted

**Option B: Using MySQL Workbench**
- [ ] Open MySQL Workbench
- [ ] Connect to your MySQL server
- [ ] File → Open SQL Script
- [ ] Select `backend/database/schema.sql`
- [ ] Click Execute button (⚡)
- [ ] Wait for "Action Output" to show success

### 2.2 Verify Database Creation
- [ ] Run these commands in MySQL:
```sql
USE hotel_management_system;
SHOW TABLES;
SELECT COUNT(*) FROM Hotel;  -- Should show 8
SELECT COUNT(*) FROM Room;   -- Should show 24
```

---

## 📦 Step 3: Install Dependencies

### 3.1 Install Backend Dependencies
- [ ] Open PowerShell
- [ ] Navigate to project root
- [ ] Run:
```powershell
cd backend
npm install
```
- [ ] Wait for installation to complete (should see "added 115 packages")
- [ ] Verify `node_modules` folder exists in `backend/`

### 3.2 Install Frontend Dependencies
- [ ] In same PowerShell (or new one)
- [ ] Navigate to project root
- [ ] Run:
```powershell
cd ..  # If you're in backend folder
npm install
```
- [ ] Wait for installation to complete
- [ ] Verify `node_modules` folder exists in project root

---

## 🚀 Step 4: Start the Application

### 4.1 Start Backend Server
- [ ] Open PowerShell window #1
- [ ] Navigate to project root
- [ ] Run:
```powershell
cd backend
npm start
```
- [ ] **Verify you see:**
  ```
  Server is running on port 5000
  MySQL Database Connected!
  ```
- [ ] ✅ Backend is running! Leave this terminal open

**If you see errors:**
- Connection refused → MySQL not running
- Access denied → Wrong password in `.env`
- Database not found → Run schema.sql again

### 4.2 Start Frontend Server
- [ ] Open PowerShell window #2 (new terminal)
- [ ] Navigate to project root
- [ ] Run:
```powershell
npm run dev
```
- [ ] **Verify you see:**
  ```
  VITE v5.x.x  ready in xxx ms
  ➜  Local:   http://localhost:5173/
  ```
- [ ] ✅ Frontend is running! Leave this terminal open

---

## 🧪 Step 5: Test the Integration

### 5.1 Test Backend API
- [ ] Open browser
- [ ] Visit: `http://localhost:5000/`
- [ ] **Should see JSON:**
```json
{
  "message": "Hotel Management API - MySQL Database Integrated",
  "version": "2.0.0",
  "database": "MySQL",
  "endpoints": { ... }
}
```
- [ ] ✅ Backend API is working!

### 5.2 Test Hotels Endpoint
- [ ] Visit: `http://localhost:5000/api/hotels`
- [ ] **Should see array of 8 hotels** with data from MySQL
- [ ] ✅ Hotels API connected to database!

### 5.3 Test Frontend Application
- [ ] Visit: `http://localhost:5173/`
- [ ] **Should see:**
  - Header with logo and navigation
  - Search bar
  - Grid of hotel cards (8 hotels)
- [ ] ✅ Frontend loaded successfully!

### 5.4 Test Search Functionality
- [ ] In search bar, type "Paris"
- [ ] Click Search button
- [ ] **Should see:** Hotels in Paris filtered
- [ ] ✅ Search is working!

### 5.5 Test Hotel Details
- [ ] Click on any hotel card
- [ ] **Should see:** Hotel details page with:
  - Hotel name and image
  - Description
  - Amenities list
  - Price
  - "Book Now" button
  - "Add to Wishlist" button
- [ ] ✅ Hotel details working!

### 5.6 Test Booking Creation
- [ ] Click "Book Now" on a hotel
- [ ] **Should see:** Booking modal
- [ ] Fill in booking form:
  - Name: Test User
  - Email: test@example.com
  - Check-in: (select future date)
  - Check-out: (select date after check-in)
  - Guests: 2
- [ ] Click "Confirm Booking"
- [ ] **Should see:** Success message
- [ ] ✅ Booking creation working!

### 5.7 Verify Booking in Database
- [ ] In MySQL, run:
```sql
USE hotel_management_system;
SELECT * FROM Booking ORDER BY created_at DESC LIMIT 1;
SELECT * FROM Customer WHERE email = 'test@example.com';
```
- [ ] **Should see:** Your test booking and customer record
- [ ] ✅ Database transaction successful!

### 5.8 Test Wishlist
- [ ] On hotel details page, click "Add to Wishlist"
- [ ] Enter email: test@example.com
- [ ] Click "Add"
- [ ] **Should see:** Success message
- [ ] Click wishlist icon in header
- [ ] **Should see:** Hotel in wishlist
- [ ] ✅ Wishlist working!

### 5.9 Verify Wishlist in Database
- [ ] In MySQL, run:
```sql
SELECT w.*, h.name, c.email
FROM Wishlist w
JOIN Hotel h ON w.hotel_id = h.hotel_id
JOIN Customer c ON w.customer_id = c.customer_id
WHERE c.email = 'test@example.com';
```
- [ ] **Should see:** Wishlist entry with hotel and customer details
- [ ] ✅ Wishlist database integration working!

---

## 🎉 Step 6: Final Verification

### Check All Features
- [ ] Can view all hotels
- [ ] Can search hotels by location
- [ ] Can filter hotels by price
- [ ] Can sort hotels by rating/price
- [ ] Can view hotel details
- [ ] Can create bookings
- [ ] Can add hotels to wishlist
- [ ] Can remove hotels from wishlist
- [ ] Customer automatically created on first booking
- [ ] Room status updates after booking

### Check Database State
- [ ] Run in MySQL:
```sql
USE hotel_management_system;

-- Check tables exist
SHOW TABLES;  -- Should show 6 tables

-- Check sample data
SELECT COUNT(*) FROM Hotel;     -- Should be 8+
SELECT COUNT(*) FROM Room;      -- Should be 24+
SELECT COUNT(*) FROM Customer;  -- Should have your test customers
SELECT COUNT(*) FROM Booking;   -- Should have your test bookings
SELECT COUNT(*) FROM Wishlist;  -- Should have your wishlist items

-- Check relationships
SELECT 
  b.booking_number,
  h.name AS hotel_name,
  c.email AS customer_email,
  b.status
FROM Booking b
JOIN Hotel h ON b.hotel_id = h.hotel_id
JOIN Customer c ON b.customer_id = c.customer_id;
```
- [ ] ✅ All data relationships working!

---

## 📊 Success Criteria

Your setup is complete when ALL of these are true:

✅ **Backend:**
- [ ] Server starts without errors
- [ ] Shows "MySQL Database Connected!" message
- [ ] API endpoints return data from MySQL
- [ ] Can create/read/update/delete records

✅ **Frontend:**
- [ ] Vite dev server starts
- [ ] Hotels load from database
- [ ] Search and filters work
- [ ] Can navigate between pages
- [ ] Can create bookings
- [ ] Can manage wishlist

✅ **Database:**
- [ ] Database `hotel_management_system` exists
- [ ] All 6 tables created (Hotel, Room, Customer, Booking, Payment, Wishlist)
- [ ] Sample data loaded (8 hotels, 24 rooms)
- [ ] Foreign key relationships working
- [ ] Indexes created
- [ ] Transactions working (booking creates customer + booking + updates room)

✅ **Integration:**
- [ ] Frontend calls Backend API
- [ ] Backend queries MySQL database
- [ ] Data flows correctly: Frontend ↔ Backend ↔ MySQL
- [ ] No CORS errors
- [ ] No connection errors
- [ ] All CRUD operations work

---

## 🐛 Troubleshooting

### Problem: Backend won't start
**Check:**
- [ ] MySQL server is running: `Get-Service MySQL*`
- [ ] Password in `backend/.env` is correct
- [ ] Port 5000 is not in use
- [ ] Dependencies installed: `cd backend && npm install`

### Problem: "Database not found"
**Solution:**
- [ ] Run schema file: `mysql -u root -p < backend/database/schema.sql`
- [ ] Or in MySQL Workbench: Execute `schema.sql`

### Problem: No hotels showing
**Check:**
- [ ] Backend running and accessible: `http://localhost:5000/api/hotels`
- [ ] Sample data exists: `SELECT * FROM Hotel;`
- [ ] Browser console for errors (F12)
- [ ] Frontend API calls correct URL (check `src/services/api.js`)

### Problem: Booking fails
**Check:**
- [ ] Hotel has available rooms: `SELECT * FROM Room WHERE hotel_id = 1 AND status = 'available';`
- [ ] Email format is valid
- [ ] Dates are in future
- [ ] Check-out is after check-in
- [ ] Backend console for error messages

### Problem: Wishlist not working
**Check:**
- [ ] Email exists or can be auto-created
- [ ] Hotel ID is valid
- [ ] Not already in wishlist
- [ ] Backend logs for errors

---

## 📚 Next Steps After Setup

- [ ] Review code in `backend/routes/` to understand API logic
- [ ] Review database schema in `backend/database/schema.sql`
- [ ] Read `ARCHITECTURE.md` for system overview
- [ ] Customize hotel data for your needs
- [ ] Add more features (authentication, payments, reviews)
- [ ] Deploy to production server

---

## 🎓 Learning Resources

- [ ] Read `INTEGRATION_COMPLETE.md` - Complete feature list
- [ ] Read `DATABASE_SETUP.md` - Detailed setup guide
- [ ] Read `QUICK_START.md` - Quick reference
- [ ] Read `ARCHITECTURE.md` - System architecture diagrams
- [ ] Explore MySQL schema: `backend/database/schema.sql`
- [ ] Review API code: `backend/routes/*.js`

---

## ✅ Setup Complete!

When you've checked off all items above:

🎉 **Congratulations!** 

Your Hotel Management System is fully integrated with MySQL database and ready to use!

**Both terminals should be running:**
- Terminal 1: Backend server (port 5000)
- Terminal 2: Frontend dev server (port 5173)

**Access your application:**
- Frontend UI: http://localhost:5173/
- Backend API: http://localhost:5000/
- MySQL Database: hotel_management_system

---

**Need help?** Refer to the troubleshooting section above or check the documentation files.

**Happy coding! 🚀**
