-- Update all hotel images with real hotel images

-- 1. The Taj Mahal Palace - Iconic heritage hotel
UPDATE hotel 
SET image_url = 'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?w=800&q=80'
WHERE Name = 'The Taj Mahal Palace';

-- 2. Trident Nariman Point - Modern luxury hotel
UPDATE hotel 
SET image_url = 'https://images.unsplash.com/photo-1551882547-ff40c63fe5fa?w=800&q=80'
WHERE Name = 'Trident Nariman Point';

-- 3. ITC Grand Central - Contemporary business hotel
UPDATE hotel 
SET image_url = 'https://images.unsplash.com/photo-1566073771259-6a8506099945?w=800&q=80'
WHERE Name = 'ITC Grand Central';

-- 4. The St. Regis Mumbai - Ultra-luxury hotel
UPDATE hotel 
SET image_url = 'https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?w=800&q=80'
WHERE Name = 'The St. Regis Mumbai';

-- 5. JW Marriott Juhu - Beachfront luxury resort
UPDATE hotel 
SET image_url = 'https://images.unsplash.com/photo-1571896349842-33c89424de2d?w=800&q=80'
WHERE Name = 'JW Marriott Juhu';

-- 6. Sahara Star - Unique architectural marvel
UPDATE hotel 
SET image_url = 'https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?w=800&q=80'
WHERE Name = 'Sahara Star';

-- 7. Four Seasons Hotel - Contemporary elegance
UPDATE hotel 
SET image_url = 'https://images.unsplash.com/photo-1564501049412-61c2a3083791?w=800&q=80'
WHERE Name = 'Four Seasons Hotel';

-- 8. The Oberoi - Classic luxury hotel
UPDATE hotel 
SET image_url = 'https://images.unsplash.com/photo-1445019980597-93fa8acb246c?w=800&q=80'
WHERE Name = 'The Oberoi';

-- 9. Hotel Marine Plaza - Heritage Art Deco hotel
UPDATE hotel 
SET image_url = 'https://images.unsplash.com/photo-1549294413-26f195200c16?w=800&q=80'
WHERE Name = 'Hotel Marine Plaza';

-- 10. The Lalit Mumbai - Modern luxury hotel
UPDATE hotel 
SET image_url = 'https://images.unsplash.com/photo-1512453979798-5ea266f8880c?w=800&q=80'
WHERE Name = 'The Lalit Mumbai';

-- Verify all updates
SELECT Name, image_url FROM hotel ORDER BY Hotel_ID;
