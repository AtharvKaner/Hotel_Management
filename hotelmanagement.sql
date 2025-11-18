-- =====================================================
-- 💠 DATABASE CREATION (DDL)
-- =====================================================

CREATE DATABASE IF NOT EXISTS hotel_management_system;
USE hotel_management_system;

-- Disable FK checks while recreating
SET FOREIGN_KEY_CHECKS = 0;

DROP TABLE IF EXISTS Dines_At;
DROP TABLE IF EXISTS Avails;
DROP TABLE IF EXISTS Provides;
DROP TABLE IF EXISTS Assigned_To;
DROP TABLE IF EXISTS Manages;
DROP TABLE IF EXISTS Order_Item;
DROP TABLE IF EXISTS Food_Order;
DROP TABLE IF EXISTS Menu_Item;
DROP TABLE IF EXISTS Restaurant;
DROP TABLE IF EXISTS Service;
DROP TABLE IF EXISTS Staff;
DROP TABLE IF EXISTS Payment;
DROP TABLE IF EXISTS Booking;
DROP TABLE IF EXISTS Customer;
DROP TABLE IF EXISTS Room;
DROP TABLE IF EXISTS Hotel;

SET FOREIGN_KEY_CHECKS = 1;

-- =====================================================
-- 💠 TABLE CREATION (DDL)
-- =====================================================

CREATE TABLE IF NOT EXISTS Hotel (
    Hotel_ID INT AUTO_INCREMENT PRIMARY KEY,
    Name VARCHAR(100) NOT NULL,
    Location VARCHAR(150) NOT NULL,
    Rating DECIMAL(2,1),
    No_of_Rooms INT,
    Contact_Number VARCHAR(15),
    Email VARCHAR(100)
);

CREATE TABLE IF NOT EXISTS Room (
    Room_ID INT AUTO_INCREMENT PRIMARY KEY,
    Room_No VARCHAR(10) NOT NULL,
    Type VARCHAR(50),
    Price DECIMAL(10,2),
    Status ENUM('Available', 'Booked', 'Maintenance') DEFAULT 'Available',
    Description TEXT,
    Hotel_ID INT,
    FOREIGN KEY (Hotel_ID) REFERENCES Hotel(Hotel_ID)
        ON DELETE CASCADE ON UPDATE CASCADE
);

CREATE TABLE IF NOT EXISTS Customer (
    Customer_ID INT AUTO_INCREMENT PRIMARY KEY,
    First_Name VARCHAR(50),
    Last_Name VARCHAR(50),
    Phone VARCHAR(15),
    Email VARCHAR(100) UNIQUE,
    Password VARCHAR(255) NOT NULL,
    Address VARCHAR(255),
    DOB DATE,
    Aadhar_No VARCHAR(12) UNIQUE
);


CREATE TABLE IF NOT EXISTS Booking (
    Booking_ID INT AUTO_INCREMENT PRIMARY KEY,
    Check_in DATE,
    Check_out DATE,
    Status ENUM('Confirmed', 'Checked-In', 'Checked-Out', 'Cancelled') DEFAULT 'Confirmed',
    Customer_ID INT,
    Room_ID INT,
    FOREIGN KEY (Customer_ID) REFERENCES Customer(Customer_ID)
        ON DELETE CASCADE ON UPDATE CASCADE,
    FOREIGN KEY (Room_ID) REFERENCES Room(Room_ID)
        ON DELETE CASCADE ON UPDATE CASCADE
);

CREATE TABLE IF NOT EXISTS Payment (
    Payment_ID INT AUTO_INCREMENT PRIMARY KEY,
    Amount DECIMAL(10,2),
    Method ENUM('Cash', 'Card', 'UPI', 'Online') DEFAULT 'Cash',
    Payment_Date DATE,
    Booking_ID INT,
    FOREIGN KEY (Booking_ID) REFERENCES Booking(Booking_ID)
        ON DELETE CASCADE ON UPDATE CASCADE
);

CREATE TABLE IF NOT EXISTS Staff (
    Staff_ID INT AUTO_INCREMENT PRIMARY KEY,
    First_Name VARCHAR(50),
    Last_Name VARCHAR(50),
    Role VARCHAR(50),
    Salary DECIMAL(10,2),
    Phone VARCHAR(15),
    Email VARCHAR(100),
    Hotel_ID INT,
    FOREIGN KEY (Hotel_ID) REFERENCES Hotel(Hotel_ID)
        ON DELETE CASCADE ON UPDATE CASCADE
);

CREATE TABLE IF NOT EXISTS Service (
    Service_ID INT AUTO_INCREMENT PRIMARY KEY,
    Name VARCHAR(100),
    Price DECIMAL(10,2),
    Description TEXT
);

CREATE TABLE IF NOT EXISTS Restaurant (
    Restaurant_ID INT AUTO_INCREMENT PRIMARY KEY,
    Name VARCHAR(100),
    Cuisine_Type VARCHAR(50),
    Capacity INT,
    Hotel_ID INT,
    FOREIGN KEY (Hotel_ID) REFERENCES Hotel(Hotel_ID)
        ON DELETE CASCADE ON UPDATE CASCADE
);

CREATE TABLE IF NOT EXISTS Menu_Item (
    Item_ID INT AUTO_INCREMENT PRIMARY KEY,
    Name VARCHAR(100),
    Price DECIMAL(10,2),
    Restaurant_ID INT,
    FOREIGN KEY (Restaurant_ID) REFERENCES Restaurant(Restaurant_ID)
        ON DELETE CASCADE ON UPDATE CASCADE
);

CREATE TABLE IF NOT EXISTS Food_Order (
    Order_ID INT AUTO_INCREMENT PRIMARY KEY,
    Order_Date DATE,
    Total_Amount DECIMAL(10,2),
    Customer_ID INT,
    Restaurant_ID INT,
    FOREIGN KEY (Customer_ID) REFERENCES Customer(Customer_ID)
        ON DELETE CASCADE ON UPDATE CASCADE,
    FOREIGN KEY (Restaurant_ID) REFERENCES Restaurant(Restaurant_ID)
        ON DELETE CASCADE ON UPDATE CASCADE
);

CREATE TABLE IF NOT EXISTS Order_Item (
    Order_ID INT,
    Item_ID INT,
    Quantity INT DEFAULT 1,
    PRIMARY KEY (Order_ID, Item_ID),
    FOREIGN KEY (Order_ID) REFERENCES Food_Order(Order_ID)
        ON DELETE CASCADE ON UPDATE CASCADE,
    FOREIGN KEY (Item_ID) REFERENCES Menu_Item(Item_ID)
        ON DELETE CASCADE ON UPDATE CASCADE
);

CREATE TABLE IF NOT EXISTS Manages (
    Staff_ID INT,
    Hotel_ID INT,
    PRIMARY KEY (Staff_ID, Hotel_ID),
    FOREIGN KEY (Staff_ID) REFERENCES Staff(Staff_ID)
        ON DELETE CASCADE ON UPDATE CASCADE,
    FOREIGN KEY (Hotel_ID) REFERENCES Hotel(Hotel_ID)
        ON DELETE CASCADE ON UPDATE CASCADE
);

CREATE TABLE IF NOT EXISTS Assigned_To (
    Staff_ID INT,
    Room_ID INT,
    PRIMARY KEY (Staff_ID, Room_ID),
    FOREIGN KEY (Staff_ID) REFERENCES Staff(Staff_ID)
        ON DELETE CASCADE ON UPDATE CASCADE,
    FOREIGN KEY (Room_ID) REFERENCES Room(Room_ID)
        ON DELETE CASCADE ON UPDATE CASCADE
);

CREATE TABLE IF NOT EXISTS Provides (
    Hotel_ID INT,
    Service_ID INT,
    PRIMARY KEY (Hotel_ID, Service_ID),
    FOREIGN KEY (Hotel_ID) REFERENCES Hotel(Hotel_ID)
        ON DELETE CASCADE ON UPDATE CASCADE,
    FOREIGN KEY (Service_ID) REFERENCES Service(Service_ID)
        ON DELETE CASCADE ON UPDATE CASCADE
);

CREATE TABLE IF NOT EXISTS Avails (
    Customer_ID INT,
    Service_ID INT,
    PRIMARY KEY (Customer_ID, Service_ID),
    FOREIGN KEY (Customer_ID) REFERENCES Customer(Customer_ID)
        ON DELETE CASCADE ON UPDATE CASCADE,
    FOREIGN KEY (Service_ID) REFERENCES Service(Service_ID)
        ON DELETE CASCADE ON UPDATE CASCADE
);

CREATE TABLE IF NOT EXISTS Dines_At (
    Customer_ID INT,
    Restaurant_ID INT,
    PRIMARY KEY (Customer_ID, Restaurant_ID),
    FOREIGN KEY (Customer_ID) REFERENCES Customer(Customer_ID)
        ON DELETE CASCADE ON UPDATE CASCADE,
    FOREIGN KEY (Restaurant_ID) REFERENCES Restaurant(Restaurant_ID)
        ON DELETE CASCADE ON UPDATE CASCADE
);

-- =====================================================
-- 💠 TRIGGERS (Automatic actions)
-- =====================================================

-- 1️⃣ Auto update room status when booking is created
DELIMITER //
CREATE TRIGGER after_booking_insert
AFTER INSERT ON Booking
FOR EACH ROW
BEGIN
    UPDATE Room
    SET Status = 'Booked'
    WHERE Room_ID = NEW.Room_ID;
END;
//
DELIMITER ;

-- 2️⃣ Auto make room available when booking is cancelled or checked-out
DELIMITER //
CREATE TRIGGER after_booking_update
AFTER UPDATE ON Booking
FOR EACH ROW
BEGIN
    IF NEW.Status IN ('Cancelled', 'Checked-Out') THEN
        UPDATE Room
        SET Status = 'Available'
        WHERE Room_ID = NEW.Room_ID;
    END IF;
END;
//
DELIMITER ;

-- 3️⃣ Log payments automatically
CREATE TABLE IF NOT EXISTS Payment_Log (
    Log_ID INT AUTO_INCREMENT PRIMARY KEY,
    Booking_ID INT,
    Amount DECIMAL(10,2),
    Method VARCHAR(20),
    Log_Time TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

DELIMITER //
CREATE TRIGGER after_payment_insert
AFTER INSERT ON Payment
FOR EACH ROW
BEGIN
    INSERT INTO Payment_Log (Booking_ID, Amount, Method)
    VALUES (NEW.Booking_ID, NEW.Amount, NEW.Method);
END;
//
DELIMITER ;

-- =====================================================
-- 💠 DCL (User control)
-- =====================================================
-- Create user for your website backend
CREATE USER IF NOT EXISTS 'hotel_admin'@'localhost' IDENTIFIED BY 'hotel123';
GRANT SELECT, INSERT, UPDATE, DELETE ON hotel_management_system.* TO 'hotel_admin'@'localhost';
FLUSH PRIVILEGES;

-- =====================================================
-- 💠 EXAMPLE DML (for website usage)
-- =====================================================

-- Fetch all hotels
SELECT * FROM Hotel;

-- Show rooms by hotel
SELECT h.Name AS Hotel, r.Room_No, r.Type, r.Price, r.Status
FROM Room r
JOIN Hotel h ON r.Hotel_ID = h.Hotel_ID
ORDER BY h.Name;

-- Available rooms only
SELECT h.Name AS Hotel, r.Room_No, r.Type, r.Price
FROM Room r
JOIN Hotel h ON r.Hotel_ID = h.Hotel_ID
WHERE r.Status = 'Available';

-- Show customer bookings with hotel name
SELECT 
    b.Booking_ID, 
    c.First_Name AS Customer_First_Name,
    c.Last_Name AS Customer_Last_Name,
    CONCAT(c.First_Name, ' ', c.Last_Name) AS Customer_Name,
    c.Email AS Username,   -- 👈 this acts as login/username
    h.Name AS Hotel_Name, 
    r.Room_No, 
    b.Check_in, 
    b.Check_out, 
    b.Status
FROM Booking b
JOIN Customer c ON b.Customer_ID = c.Customer_ID
JOIN Room r ON b.Room_ID = r.Room_ID
JOIN Hotel h ON r.Hotel_ID = h.Hotel_ID
ORDER BY b.Booking_ID;

-- Show services by hotel
SELECT h.Name AS Hotel, s.Name AS Service, s.Price
FROM Provides p
JOIN Hotel h ON p.Hotel_ID = h.Hotel_ID
JOIN Service s ON p.Service_ID = s.Service_ID;


-- =====================================================
-- 💠 INSERT DATA (DML)
-- =====================================================

-- HOTEL TABLE
INSERT INTO Hotel (Name, Location, Rating, No_of_Rooms, Contact_Number, Email) VALUES
('The Taj Mahal Palace', 'Colaba, Mumbai', 5.0, 285, '02266653366', 'info@tajhotels.com'),
('Trident Nariman Point', 'Nariman Point, Mumbai', 4.7, 300, '02266324343', 'stay@tridenthotels.com'),
('ITC Grand Central', 'Parel, Mumbai', 4.6, 240, '02224101010', 'reservations@itchotels.com'),
('The St. Regis Mumbai', 'Lower Parel, Mumbai', 4.8, 395, '02261628000', 'info@stregismumbai.com'),
('JW Marriott Juhu', 'Juhu Tara Road, Mumbai', 4.7, 355, '02266933344', 'reservations@jwmarriottjuhu.com'),
('Sahara Star', 'Vile Parle, Mumbai', 4.4, 354, '02239895000', 'info@saharastar.com'),
('Four Seasons Hotel', 'Worli, Mumbai', 4.6, 202, '02224818000', 'contact@fourseasons.com'),
('The Oberoi', 'Nariman Point, Mumbai', 4.9, 287, '02266325757', 'reservations@oberoimumbai.com'),
('Hotel Marine Plaza', 'Marine Drive, Mumbai', 4.3, 68, '02222851212', 'bookings@marineplaza.com'),
('The Lalit Mumbai', 'Andheri East, Mumbai', 4.5, 369, '02266992222', 'stay@thelalitmumbai.com');


-- ROOM TABLE
INSERT INTO Room (Room_No, Type, Price, Status, Description, Hotel_ID) VALUES
('101', 'Deluxe', 7500.00, 'Available', 'Spacious sea-view deluxe room', 1),
('102', 'Suite', 12000.00, 'Booked', 'Luxury suite with private balcony', 1),
('201', 'Standard', 5000.00, 'Available', 'Comfortable room with city view', 2),
('301', 'Executive', 8500.00, 'Available', 'Business suite with workspace', 3),
('302', 'Luxury Suite', 15000.00, 'Booked', 'Premium suite with bathtub and minibar', 4),
('401', 'Premier', 9500.00, 'Available', 'High-floor room with premium amenities', 5),
('402', 'Deluxe', 7000.00, 'Maintenance', 'Cozy room currently under renovation', 6),
('501', 'Standard', 4800.00, 'Available', 'Standard comfort room with all facilities', 7),
('601', 'Executive', 8900.00, 'Available', 'Modern executive room', 8),
('701', 'Luxury Suite', 15500.00, 'Booked', 'Luxury suite with sea-facing balcony', 9);

-- Existing rooms kept intact, adding more "Available" ones per hotel

INSERT INTO Room (Room_No, Type, Price, Status, Description, Hotel_ID) VALUES
('103', 'Standard', 6800.00, 'Available', 'Cozy room ideal for short stays', 1),
('104', 'Executive', 9500.00, 'Available', 'Executive floor room with minibar', 1),

('202', 'Suite', 11000.00, 'Available', 'Luxury suite with lounge access', 2),
('203', 'Deluxe', 8000.00, 'Available', 'Spacious deluxe room with city view', 2),

('302A', 'Premium', 8700.00, 'Available', 'Corner room with workspace and sofa', 3),
('303', 'Standard', 6000.00, 'Available', 'Basic room with modern amenities', 3),

('303A', 'Deluxe', 9000.00, 'Available', 'Deluxe city-view room with breakfast', 4),
('304', 'Executive', 11000.00, 'Available', 'High-floor executive suite', 4),

('402A', 'Superior', 7200.00, 'Available', 'Cozy superior room with balcony', 5),
('403', 'Luxury', 12500.00, 'Available', 'Top-floor luxury room with sea view', 5),

('403A', 'Standard', 4800.00, 'Available', 'Basic air-conditioned comfort room', 6),
('404', 'Executive', 8200.00, 'Available', 'Modern business-class room', 6),

('502', 'Premier', 9300.00, 'Available', 'Elegant premier room for executives', 7),
('503', 'Deluxe', 7100.00, 'Available', 'Comfort deluxe room with free WiFi', 7),

('602', 'Suite', 9800.00, 'Available', 'Luxury suite with dining area', 8),
('603', 'Standard', 5500.00, 'Available', 'Compact yet comfortable stay', 8),

('702', 'Deluxe', 7700.00, 'Available', 'Elegant deluxe with bay window', 9),
('703', 'Executive', 9100.00, 'Available', 'Executive suite for couples', 9),

('801', 'Luxury Suite', 15800.00, 'Available', 'High-end suite with rooftop view', 10),
('802', 'Standard', 6000.00, 'Available', 'Affordable yet comfortable stay', 10);

-- CUSTOMER TABLE
INSERT INTO Customer (First_Name, Last_Name, Phone, Email, Password, Address, DOB, Aadhar_No) VALUES
('Atharv', 'Patil', '9876543210', 'atharv@gmail.com', 'atharv123', 'Mumbai, India', '2005-02-10', '123412341234'),
('Riya', 'Sharma', '9823123456', 'riya.sharma@gmail.com', 'riya123', 'Thane, India', '2004-08-15', '234523452345'),
('Karan', 'Mehta', '9988776655', 'karan.m@gmail.com', 'karan123', 'Andheri, Mumbai', '2003-05-20', '345634563456'),
('Priya', 'Singh', '9765432109', 'priya.singh@gmail.com', 'priya123', 'Bandra, Mumbai', '2002-12-12', '456745674567'),
('Arjun', 'Deshmukh', '9845123789', 'arjun.d@gmail.com', 'arjun123', 'Parel, Mumbai', '2005-01-01', '567856785678'),
('Sneha', 'Rao', '9834598765', 'sneha.rao@gmail.com', 'sneha123', 'Chembur, Mumbai', '2003-07-30', '678967896789'),
('Manav', 'Kale', '9823456789', 'manav.kale@gmail.com', 'manav123', 'Dadar, Mumbai', '2004-10-10', '789078907890'),
('Aisha', 'Khan', '9812345678', 'aisha.khan@gmail.com', 'aisha123', 'Kurla, Mumbai', '2005-03-03', '890189018901'),
('Rahul', 'Joshi', '9825678901', 'rahul.j@gmail.com', 'rahul123', 'Borivali, Mumbai', '2002-09-09', '901290129012'),
('Meera', 'Nair', '9876501234', 'meera.nair@gmail.com', 'meera123', 'Ghatkopar, Mumbai', '2003-11-11', '912391239123');


-- BOOKING TABLE
INSERT INTO Booking (Check_in, Check_out, Status, Customer_ID, Room_ID) VALUES
('2025-11-05', '2025-11-08', 'Confirmed', 1, 1),
('2025-11-03', '2025-11-06', 'Checked-In', 2, 2),
('2025-11-10', '2025-11-12', 'Confirmed', 3, 3),
('2025-11-07', '2025-11-09', 'Checked-Out', 4, 4),
('2025-11-04', '2025-11-08', 'Cancelled', 5, 5),
('2025-11-09', '2025-11-11', 'Confirmed', 6, 6),
('2025-11-06', '2025-11-09', 'Confirmed', 7, 7),
('2025-11-10', '2025-11-14', 'Confirmed', 8, 8),
('2025-11-02', '2025-11-05', 'Checked-In', 9, 9),
('2025-11-11', '2025-11-13', 'Confirmed', 10, 10);


-- PAYMENT TABLE
INSERT INTO Payment (Amount, Method, Payment_Date, Booking_ID) VALUES
(7500.00, 'Card', '2025-11-04', 1),
(12000.00, 'UPI', '2025-11-03', 2),
(5000.00, 'Cash', '2025-11-09', 3),
(8500.00, 'Online', '2025-11-06', 4),
(15000.00, 'Card', '2025-11-04', 5),
(9500.00, 'Cash', '2025-11-08', 6),
(7000.00, 'Card', '2025-11-06', 7),
(4800.00, 'UPI', '2025-11-10', 8),
(8900.00, 'Online', '2025-11-02', 9),
(15500.00, 'Card', '2025-11-11', 10);


-- STAFF TABLE
INSERT INTO Staff (First_Name, Last_Name, Role, Salary, Phone, Email, Hotel_ID) VALUES
('Ramesh', 'Iyer', 'Manager', 55000, '9876543101', 'ramesh.iyer@taj.com', 1),
('Anita', 'Desai', 'Receptionist', 30000, '9823123001', 'anita.desai@trident.com', 2),
('Vikram', 'Patil', 'Chef', 40000, '9898989898', 'vikram.p@itc.com', 3),
('Suresh', 'Rao', 'Waiter', 20000, '9845001234', 'suresh.rao@stregis.com', 4),
('Pooja', 'Naik', 'Housekeeping', 25000, '9834123456', 'pooja.naik@jwmarriott.com', 5),
('Deepak', 'Joshi', 'Receptionist', 28000, '9812345670', 'deepak.joshi@saharastar.com', 6),
('Neha', 'Kulkarni', 'Manager', 56000, '9823456780', 'neha.k@fourseasons.com', 7),
('Arjun', 'Shetty', 'Security', 22000, '9876512345', 'arjun.s@oberoi.com', 8),
('Priya', 'Bhat', 'Chef', 42000, '9823456123', 'priya.b@marineplaza.com', 9),
('Raj', 'Kapoor', 'Manager', 58000, '9876543222', 'raj.k@lalitmumbai.com', 10);


-- SERVICE TABLE
INSERT INTO Service (Name, Price, Description) VALUES
('Spa Therapy', 3000.00, 'Relaxing full-body massage and spa service'),
('Laundry Service', 500.00, '24-hour laundry and dry-cleaning service'),
('Airport Pickup', 1200.00, 'Luxury airport pickup and drop-off'),
('Room Service', 200.00, 'Food and drinks delivered to your room'),
('Gym Access', 0.00, 'Free access to hotel gym facilities'),
('Swimming Pool', 0.00, 'Access to swimming pool'),
('WiFi', 0.00, 'Free high-speed WiFi'),
('Mini Bar', 800.00, 'In-room mini bar with drinks and snacks'),
('Car Rental', 2500.00, 'Rent a car with driver'),
('Conference Hall', 4000.00, 'Spacious hall for meetings and events');


-- RESTAURANT TABLE
INSERT INTO Restaurant (Name, Cuisine_Type, Capacity, Hotel_ID) VALUES
('Sea Lounge', 'Continental', 80, 1),
('Frangipani', 'Italian', 100, 2),
('Hornby’s Pavilion', 'Indian', 120, 3),
('By the Mekong', 'Asian', 90, 4),
('Lotus Café', 'Multi-Cuisine', 110, 5),
('Earth Plate', 'Global', 130, 6),
('San Qi', 'Asian Fusion', 85, 7),
('Fenix', 'European', 100, 8),
('Bayview', 'Seafood', 70, 9),
('24/7 Restaurant', 'Multi-Cuisine', 150, 10);


-- MENU ITEM TABLE
INSERT INTO Menu_Item (Name, Price, Restaurant_ID) VALUES
('Butter Chicken', 650.00, 3),
('Margherita Pizza', 550.00, 2),
('Pasta Alfredo', 600.00, 2),
('Paneer Tikka', 450.00, 5),
('Sushi Platter', 950.00, 4),
('Cheesecake', 400.00, 6),
('Biryani', 700.00, 3),
('Caesar Salad', 500.00, 1),
('Seafood Platter', 1200.00, 9),
('Chocolate Brownie', 350.00, 10);


-- FOOD ORDER TABLE
INSERT INTO Food_Order (Order_Date, Total_Amount, Customer_ID, Restaurant_ID) VALUES
('2025-11-05', 1150.00, 1, 3),
('2025-11-06', 950.00, 2, 2),
('2025-11-07', 1450.00, 3, 5),
('2025-11-08', 1200.00, 4, 9),
('2025-11-09', 850.00, 5, 1),
('2025-11-10', 1600.00, 6, 4),
('2025-11-11', 1400.00, 7, 10),
('2025-11-12', 1300.00, 8, 8),
('2025-11-13', 1000.00, 9, 6),
('2025-11-14', 900.00, 10, 7);


-- ORDER ITEM TABLE
INSERT INTO Order_Item (Order_ID, Item_ID, Quantity) VALUES
(1, 7, 1),
(1, 3, 1),
(2, 2, 2),
(3, 4, 1),
(3, 10, 1),
(4, 9, 1),
(5, 8, 1),
(6, 5, 1),
(7, 10, 2),
(8, 6, 1);


-- MANAGES TABLE
INSERT INTO Manages VALUES
(1, 1),
(7, 7),
(10, 10);


-- ASSIGNED_TO TABLE
INSERT INTO Assigned_To VALUES
(2, 1),
(4, 2),
(5, 3),
(6, 4),
(8, 5);


-- PROVIDES TABLE
INSERT INTO Provides VALUES
(1, 1),
(1, 2),
(2, 4),
(3, 3),
(4, 5),
(5, 6),
(6, 7),
(7, 8),
(8, 9),
(9, 10);


-- AVAILS TABLE
INSERT INTO Avails VALUES
(1, 1),
(2, 3),
(3, 2),
(4, 5),
(5, 4),
(6, 7),
(7, 6),
(8, 8),
(9, 9),
(10, 10);


-- DINES_AT TABLE
INSERT INTO Dines_At VALUES
(1, 3),
(2, 2),
(3, 5),
(4, 9),
(5, 1),
(6, 4),
(7, 10),
(8, 8),
(9, 6),
(10, 7);

-- =====================================================
-- 💠 VIEW CREATION (Simplify Booking Query)
-- =====================================================

CREATE OR REPLACE VIEW Booking_Details AS
SELECT 
    b.Booking_ID,
    CONCAT(c.First_Name, ' ', c.Last_Name) AS Customer_Name,
    c.Email AS Customer_Email,
    h.Name AS Hotel_Name,
    r.Room_No,
    r.Type AS Room_Type,
    r.Price AS Room_Price,
    b.Check_in,
    b.Check_out,
    b.Status,
    p.Amount AS Payment_Amount,
    p.Method AS Payment_Method
FROM Booking b
JOIN Customer c ON b.Customer_ID = c.Customer_ID
JOIN Room r ON b.Room_ID = r.Room_ID
JOIN Hotel h ON r.Hotel_ID = h.Hotel_ID
LEFT JOIN Payment p ON b.Booking_ID = p.Booking_ID
ORDER BY b.Check_in DESC;

-- =====================================================
-- 💠 Fetch bookings for logged-in customer
-- =====================================================

-- Example: Show all bookings made by logged-in customer using their email
SELECT * 
FROM Booking_Details
WHERE Customer_Email = 'atharv@gmail.com'
ORDER BY Check_in DESC;
USE hotel_management_system;

-- Add the image_url column
ALTER TABLE hotel ADD COLUMN image_url VARCHAR(255) AFTER Email;

-- Update Taj Mahal Palace with the image
UPDATE hotel 
SET image_url = '/images/taj_mahal_palace.jpg' 
WHERE Name = 'The Taj Mahal Palace';

-- Verify
SELECT Name, image_url FROM hotel WHERE Name = 'The Taj Mahal Palace';

SELECT * FROM Hotel;
SELECT * FROM Room;
SELECT * FROM Customer;
SELECT * FROM Booking;
SELECT * FROM Booking_Details;



