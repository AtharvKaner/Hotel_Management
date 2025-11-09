# 🔐 MySQL Password Setup Guide

## Current Issue
Your backend cannot connect to MySQL because the root user password is not correctly configured.

**Error:** `Access denied for user 'root'@'localhost'`

---

## Option 1: Find Your Current MySQL Password (RECOMMENDED)

### Step 1: Check if you remember your MySQL password
When you installed MySQL, you were asked to create a root password. Try to remember it.

### Step 2: Test your password
1. Open **MySQL Workbench**
2. Try to connect with your password
3. If successful, use that password in Step 3

### Step 3: Update the `.env` file
Once you know your password, edit `backend/.env`:

```env
DB_PASSWORD=YOUR_ACTUAL_PASSWORD_HERE
```

**Example:**
```env
DB_PASSWORD=MySecurePass123
```

---

## Option 2: Reset MySQL Root Password

If you forgot your MySQL password, follow these steps:

### For Windows with MySQL 8.0:

#### Step 1: Stop MySQL Service
```powershell
Stop-Service MySQL80
```

#### Step 2: Create init file
Create a file: `C:\mysql-init.txt` with this content:
```sql
ALTER USER 'root'@'localhost' IDENTIFIED BY 'NewPassword123';
```

#### Step 3: Start MySQL with init file
```powershell
& "C:\Program Files\MySQL\MySQL Server 8.0\bin\mysqld.exe" --init-file=C:\mysql-init.txt --console
```

#### Step 4: Stop MySQL (Ctrl+C in that window)

#### Step 5: Start MySQL service normally
```powershell
Start-Service MySQL80
```

#### Step 6: Update `.env` file
```env
DB_PASSWORD=NewPassword123
```

---

## Option 3: Create a New MySQL User for the App

Instead of using root, create a dedicated user:

### Step 1: Open MySQL Workbench or Command Line

### Step 2: Run these commands:
```sql
-- Create new user
CREATE USER 'hotel_user'@'localhost' IDENTIFIED BY 'HotelApp2024!';

-- Grant privileges
GRANT ALL PRIVILEGES ON hotel_management_system.* TO 'hotel_user'@'localhost';

-- Apply changes
FLUSH PRIVILEGES;
```

### Step 3: Update `backend/.env`:
```env
DB_USER=hotel_user
DB_PASSWORD=HotelApp2024!
```

---

## Option 4: Quick Test - No Password (NOT RECOMMENDED FOR PRODUCTION)

If this is just for local development and you want to bypass password:

### Step 1: Modify `backend/config/database.js`
Change line 7 to remove password requirement:
```javascript
const pool = mysql.createPool({
  host: process.env.DB_HOST || 'localhost',
  user: process.env.DB_USER || 'root',
  // password: process.env.DB_PASSWORD || '',  // Comment this out
  database: process.env.DB_NAME || 'hotel_management_system',
  // ... rest of config
});
```

⚠️ **Warning:** This is insecure and only for local testing!

---

## After Setting Password

### Step 1: Update `backend/.env`
```env
PORT=5000
NODE_ENV=development

# Database Configuration
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=YOUR_ACTUAL_PASSWORD
DB_NAME=hotel_management_system
```

### Step 2: Test the connection
```powershell
cd backend
node server.js
```

### Expected Output:
```
Server is running on port 5000
Environment: development
✅ MySQL Database connected successfully
```

---

## Troubleshooting

### Error: "Access denied" (using password: YES)
- Password is wrong
- Solution: Try resetting password (Option 2)

### Error: "Access denied" (using password: NO)
- Password field is empty but MySQL requires one
- Solution: Set password in `.env` file

### Error: "Unknown database 'hotel_management_system'"
- Database doesn't exist yet
- Solution: Run the schema file:
  ```powershell
  # In MySQL Workbench: Open and run backend/database/schema.sql
  ```

### Error: "connect ECONNREFUSED"
- MySQL service is not running
- Solution:
  ```powershell
  Start-Service MySQL80
  ```

---

## Quick Check Commands

### Check MySQL Service Status:
```powershell
Get-Service MySQL80
```

### Check if database exists:
```sql
-- In MySQL Workbench
SHOW DATABASES LIKE 'hotel_management_system';
```

---

## Need More Help?

1. Check your MySQL installation folder: `C:\Program Files\MySQL\MySQL Server 8.0\`
2. Look for MySQL Workbench in Start Menu
3. Check MySQL logs: `C:\ProgramData\MySQL\MySQL Server 8.0\Data\*.err`

---

**After fixing the password, restart your backend server!**
