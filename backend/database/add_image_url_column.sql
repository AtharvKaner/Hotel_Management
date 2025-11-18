-- Add image_url column to hotel table
-- Run this in MySQL Workbench or command line as root user

-- Check if column exists, if not add it
ALTER TABLE hotel ADD COLUMN IF NOT EXISTS image_url VARCHAR(255) AFTER Email;

-- Update Taj Mahal Palace with the image
UPDATE hotel 
SET image_url = '/images/taj_mahal_palace.jpg' 
WHERE Name = 'The Taj Mahal Palace';

-- Verify the update
SELECT Hotel_ID, Name, Location, image_url 
FROM hotel 
WHERE Name = 'The Taj Mahal Palace';

-- Optional: Update other hotels with placeholder images
-- UPDATE hotel SET image_url = '/images/default-hotel.jpg' WHERE image_url IS NULL;
