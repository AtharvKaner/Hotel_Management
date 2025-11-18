-- ==================================================
-- ADD IMAGE URL COLUMN TO HOTEL TABLE
-- ==================================================
-- Run these commands in MySQL Workbench as root user
-- ==================================================

USE hotel_management_system;

-- Step 1: Add the image_url column (if it doesn't exist)
ALTER TABLE hotel ADD COLUMN image_url VARCHAR(255) AFTER Email;

-- Step 2: Update Taj Mahal Palace with the image
UPDATE hotel 
SET image_url = '/images/taj_mahal_palace.jpg' 
WHERE Name = 'The Taj Mahal Palace';

-- Step 3: Verify the update
SELECT Hotel_ID, Name, image_url 
FROM hotel 
WHERE Name = 'The Taj Mahal Palace';

-- ==================================================
-- Optional: Set default images for other hotels
-- ==================================================
UPDATE hotel SET image_url = '/images/default-hotel.jpg' WHERE image_url IS NULL;
