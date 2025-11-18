-- Add Password column to Customer table for authentication
ALTER TABLE customer ADD COLUMN IF NOT EXISTS Password VARCHAR(255);

-- Update existing customers with a default password (they can change it later)
UPDATE customer SET Password = 'password123' WHERE Password IS NULL;
