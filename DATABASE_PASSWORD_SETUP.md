# Database Setup Instructions

## Issue: Missing Password Column in Customer Table

The Customer table needs a Password column for authentication (login/signup).

## Solution: Run these SQL commands

### Option 1: Using MySQL Workbench
1. Open MySQL Workbench
2. Connect to your database as **root** user
3. Copy and paste the following SQL commands:

```sql
-- Grant ALTER permission to hotel_admin
GRANT ALTER ON hotel_management_system.* TO 'hotel_admin'@'localhost';
FLUSH PRIVILEGES;

-- Switch to your database
USE hotel_management_system;

-- Add Password column to Customer table
ALTER TABLE customer ADD COLUMN Password VARCHAR(255);

-- Set default password for existing customers  
UPDATE customer SET Password = 'password123' WHERE Password IS NULL OR Password = '';

-- Verify the column was added
SHOW COLUMNS FROM customer;
```

4. Click Execute (⚡ icon) or press Ctrl+Enter

### Option 2: Using MySQL Command Line
1. Open Command Prompt or PowerShell
2. Login as root:
   ```
   mysql -u root -p
   ```
3. Enter your root password
4. Run the commands above

### Option 3: Using the SQL file
Run this command in your terminal:
```powershell
mysql -u root -p < "d:\hotel management\project\project\backend\database\grant_alter_and_add_password.sql"
```

## After Running the SQL

Once you've added the Password column:

1. **Existing customers** will have default password: `password123`
   - They should change it after first login

2. **New signups** will work normally
   - Users can register with their chosen password

3. **Login will work** with email and password

4. **Booking will work** after login
   - System will check if user is logged in before allowing bookings

## Verify It Worked

After running the SQL, restart your backend server and try:
1. Sign up with a new account
2. Login with your credentials  
3. Try booking a room

The system should now work correctly!
