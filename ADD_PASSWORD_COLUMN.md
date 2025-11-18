# 🔑 Add Password Column to Customer Table

## The Issue
Your Customer table is missing the **Password** column needed for authentication.

**Symptoms:**
- ❌ Sign up doesn't work
- ❌ Login doesn't work  
- ❌ Booking says "Please login" but login doesn't work

## Quick Fix (Choose ONE method)

---

### ⚡ Method 1: MySQL Workbench (EASIEST - RECOMMENDED)

1. **Open MySQL Workbench**
2. **Connect as root** (not hotel_admin)
3. **Open a new SQL tab**
4. **Copy and paste this entire block:**

```sql
-- Grant ALTER permission to hotel_admin
GRANT ALTER ON hotel_management_system.* TO 'hotel_admin'@'localhost';
FLUSH PRIVILEGES;

-- Switch to database
USE hotel_management_system;

-- Add Password column
ALTER TABLE customer ADD COLUMN Password VARCHAR(255);

-- Set default password for existing customers
UPDATE customer SET Password = 'password123' WHERE Password IS NULL OR Password = '';

-- Verify it worked
SELECT COLUMN_NAME, DATA_TYPE 
FROM INFORMATION_SCHEMA.COLUMNS 
WHERE TABLE_SCHEMA = 'hotel_management_system' 
  AND TABLE_NAME = 'customer' 
  AND COLUMN_NAME = 'Password';
```

5. **Click Execute** (⚡ lightning bolt icon) or press **Ctrl+Shift+Enter**
6. **You should see:** A result showing the Password column exists

---

### 💻 Method 2: PowerShell Command

**Step 1:** Find your MySQL installation. It's usually one of these:
- `C:\Program Files\MySQL\MySQL Server 8.0\bin\mysql.exe`
- `C:\Program Files\MySQL\MySQL Server 8.4\bin\mysql.exe`
- `C:\xampp\mysql\bin\mysql.exe`

**Step 2:** Run this command (replace the path with YOUR MySQL path):

```powershell
& "C:\Program Files\MySQL\MySQL Server 8.0\bin\mysql.exe" -u root -p -e "GRANT ALTER ON hotel_management_system.* TO 'hotel_admin'@'localhost'; FLUSH PRIVILEGES; USE hotel_management_system; ALTER TABLE customer ADD COLUMN Password VARCHAR(255); UPDATE customer SET Password = 'password123';"
```

**Step 3:** Enter your root password when prompted

---

### 📄 Method 3: SQL File

If mysql is in your system PATH:

```powershell
cd "d:\hotel management\project\project\backend\database"
mysql -u root -p < grant_alter_and_add_password.sql
```

Enter your root password when prompted.

---

## ✅ Verify It Worked

### Check if Password column exists:

**In MySQL Workbench:**
```sql
USE hotel_management_system;
SHOW COLUMNS FROM customer;
```

You should see a **Password** column in the list.

---

## 🚀 After Adding the Column

### 1. **Restart your servers** (they're running in background PowerShell windows)

Find the PowerShell windows running:
- `npm start` (backend)
- `npm run dev` (frontend)

Press **Ctrl+C** in each to stop, then restart them:

```powershell
# In backend folder:
cd "d:\hotel management\project\project\backend"
npm start

# In project folder (new terminal):
cd "d:\hotel management\project\project"
npm run dev
```

### 2. **Test the system:**

1. Open http://localhost:5173
2. Click "Login" in the header
3. Click "Sign Up"
4. Fill in the form:
   - Username: Test User
   - Email: test@example.com
   - Phone: 1234567890
   - Password: test123
5. Click "Sign Up"
6. You should see "Registration successful" and be redirected
7. Now try booking a hotel room!

---

## 🎯 What This Fix Does

✅ Adds **Password** column to Customer table  
✅ Grants **ALTER** permission to hotel_admin user  
✅ Sets default password `password123` for existing customers  
✅ Enables sign up/login functionality  
✅ Enables booking after login  

---

## 🐛 Troubleshooting

### "ALTER command denied"
- You're not logged in as root
- Solution: Connect as **root** user in MySQL Workbench

### "Column 'Password' already exists"  
- Good! The column is already there
- Try signing up now

### "Access denied for user 'root'"
- Wrong root password
- Solution: Check MYSQL_PASSWORD_SETUP.md for password reset instructions

### After adding column, signup still fails
- Server needs restart
- Solution: Stop and restart both backend and frontend servers

---

## 📝 Notes

- **Existing customers** (if any) will have password: `password123`
  - They can change it later
- **New signups** work with their chosen password
- **Login** now works with email + password
- **Booking** only works when logged in (as it should)

---

**After running the SQL commands, everything should work!** ✅
