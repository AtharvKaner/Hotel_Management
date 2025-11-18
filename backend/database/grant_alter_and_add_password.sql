-- Grant ALTER permission to hotel_admin user
GRANT ALTER ON hotel_management_system.* TO 'hotel_admin'@'localhost';
FLUSH PRIVILEGES;

-- Add Password column to Customer table
USE hotel_management_system;
ALTER TABLE customer ADD COLUMN IF NOT EXISTS Password VARCHAR(255);

-- Set default password for existing customers
UPDATE customer SET Password = 'password123' WHERE Password IS NULL OR Password = '';

-- Show updated schema
SHOW COLUMNS FROM customer;
