CREATE DATABASE hotel_management_system;
USE hotel_management_system;

-- HOTEL TABLE
CREATE TABLE Hotel (
    Hotel_ID INT AUTO_INCREMENT PRIMARY KEY,
    Name VARCHAR(100) NOT NULL,
    Location VARCHAR(150) NOT NULL,
    Rating DECIMAL(2,1),
    No_of_Rooms INT,
    Contact_Number VARCHAR(15),
    Email VARCHAR(100)
);

-- ROOM TABLE
CREATE TABLE Room (
    Room_ID INT AUTO_INCREMENT PRIMARY KEY,
    Room_No VARCHAR(10) NOT NULL,
    Type VARCHAR(50),
    Price DECIMAL(10,2),
    Status ENUM('Available', 'Booked', 'Maintenance') DEFAULT 'Available',
    Hotel_ID INT,
    FOREIGN KEY (Hotel_ID) REFERENCES Hotel(Hotel_ID)
        ON DELETE CASCADE ON UPDATE CASCADE
);

-- CUSTOMER TABLE
CREATE TABLE Customer (
    Customer_ID INT AUTO_INCREMENT PRIMARY KEY,
    First_Name VARCHAR(50),
    Last_Name VARCHAR(50),
    Phone VARCHAR(15),
    Email VARCHAR(100) UNIQUE,
    Address VARCHAR(255),
    DOB DATE,
    Aadhar_No VARCHAR(12) UNIQUE
);

-- BOOKING TABLE
CREATE TABLE Booking (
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

-- PAYMENT TABLE
CREATE TABLE Payment (
    Payment_ID INT AUTO_INCREMENT PRIMARY KEY,
    Amount DECIMAL(10,2),
    Method ENUM('Cash', 'Card', 'UPI', 'Online') DEFAULT 'Cash',
    Payment_Date DATE,
    Booking_ID INT,
    FOREIGN KEY (Booking_ID) REFERENCES Booking(Booking_ID)
        ON DELETE CASCADE ON UPDATE CASCADE
);

-- STAFF TABLE
CREATE TABLE Staff (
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

-- SERVICE TABLE
CREATE TABLE Service (
    Service_ID INT AUTO_INCREMENT PRIMARY KEY,
    Name VARCHAR(100),
    Price DECIMAL(10,2),
    Description TEXT
);

-- RESTAURANT TABLE
CREATE TABLE Restaurant (
    Restaurant_ID INT AUTO_INCREMENT PRIMARY KEY,
    Name VARCHAR(100),
    Cuisine_Type VARCHAR(50),
    Capacity INT,
    Hotel_ID INT,
    FOREIGN KEY (Hotel_ID) REFERENCES Hotel(Hotel_ID)
        ON DELETE CASCADE ON UPDATE CASCADE
);

-- MENU ITEM TABLE
CREATE TABLE Menu_Item (
    Item_ID INT AUTO_INCREMENT PRIMARY KEY,
    Name VARCHAR(100),
    Price DECIMAL(10,2),
    Restaurant_ID INT,
    FOREIGN KEY (Restaurant_ID) REFERENCES Restaurant(Restaurant_ID)
        ON DELETE CASCADE ON UPDATE CASCADE
);

-- ORDER TABLE
CREATE TABLE Food_Order (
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

-- ORDER ITEM TABLE (many-to-many between Order and Menu Item)
CREATE TABLE Order_Item (
    Order_ID INT,
    Item_ID INT,
    Quantity INT DEFAULT 1,
    PRIMARY KEY (Order_ID, Item_ID),
    FOREIGN KEY (Order_ID) REFERENCES Food_Order(Order_ID)
        ON DELETE CASCADE ON UPDATE CASCADE,
    FOREIGN KEY (Item_ID) REFERENCES Menu_Item(Item_ID)
        ON DELETE CASCADE ON UPDATE CASCADE
);

-- MANAGES (which staff manages which hotel)
CREATE TABLE Manages (
    Staff_ID INT,
    Hotel_ID INT,
    PRIMARY KEY (Staff_ID, Hotel_ID),
    FOREIGN KEY (Staff_ID) REFERENCES Staff(Staff_ID)
        ON DELETE CASCADE ON UPDATE CASCADE,
    FOREIGN KEY (Hotel_ID) REFERENCES Hotel(Hotel_ID)
        ON DELETE CASCADE ON UPDATE CASCADE
);

-- ASSIGNED_TO (which staff is assigned to which room)
CREATE TABLE Assigned_To (
    Staff_ID INT,
    Room_ID INT,
    PRIMARY KEY (Staff_ID, Room_ID),
    FOREIGN KEY (Staff_ID) REFERENCES Staff(Staff_ID)
        ON DELETE CASCADE ON UPDATE CASCADE,
    FOREIGN KEY (Room_ID) REFERENCES Room(Room_ID)
        ON DELETE CASCADE ON UPDATE CASCADE
);

-- PROVIDES (which hotel provides which services)
CREATE TABLE Provides (
    Hotel_ID INT,
    Service_ID INT,
    PRIMARY KEY (Hotel_ID, Service_ID),
    FOREIGN KEY (Hotel_ID) REFERENCES Hotel(Hotel_ID)
        ON DELETE CASCADE ON UPDATE CASCADE,
    FOREIGN KEY (Service_ID) REFERENCES Service(Service_ID)
        ON DELETE CASCADE ON UPDATE CASCADE
);

-- AVAILS (which customer avails which services)
CREATE TABLE Avails (
    Customer_ID INT,
    Service_ID INT,
    PRIMARY KEY (Customer_ID, Service_ID),
    FOREIGN KEY (Customer_ID) REFERENCES Customer(Customer_ID)
        ON DELETE CASCADE ON UPDATE CASCADE,
    FOREIGN KEY (Service_ID) REFERENCES Service(Service_ID)
        ON DELETE CASCADE ON UPDATE CASCADE
);

-- DINES_AT (which customer dines at which restaurant)
CREATE TABLE Dines_At (
    Customer_ID INT,
    Restaurant_ID INT,
    PRIMARY KEY (Customer_ID, Restaurant_ID),
    FOREIGN KEY (Customer_ID) REFERENCES Customer(Customer_ID)
        ON DELETE CASCADE ON UPDATE CASCADE,
    FOREIGN KEY (Restaurant_ID) REFERENCES Restaurant(Restaurant_ID)
        ON DELETE CASCADE ON UPDATE CASCADE
);


SHOW TABLES;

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


INSERT INTO Room (Room_No, Type, Price, Status, Hotel_ID) VALUES
('101', 'Deluxe', 7500.00, 'Available', 1),
('102', 'Suite', 12000.00, 'Booked', 1),
('201', 'Standard', 5000.00, 'Available', 2),
('301', 'Executive', 8500.00, 'Available', 3),
('302', 'Luxury Suite', 15000.00, 'Booked', 4),
('401', 'Premier', 9500.00, 'Available', 5),
('402', 'Deluxe', 7000.00, 'Maintenance', 6),
('501', 'Standard', 4800.00, 'Available', 7),
('601', 'Executive', 8900.00, 'Available', 8),
('701', 'Luxury Suite', 15500.00, 'Booked', 9);

INSERT INTO Customer (First_Name, Last_Name, Phone, Email, Address, DOB, Aadhar_No) VALUES
('Atharv', 'Patil', '9876543210', 'atharv@gmail.com', 'Mumbai, India', '2005-02-10', '123412341234'),
('Riya', 'Sharma', '9823123456', 'riya.sharma@gmail.com', 'Thane, India', '2004-08-15', '234523452345'),
('Karan', 'Mehta', '9988776655', 'karan.m@gmail.com', 'Andheri, Mumbai', '2003-05-20', '345634563456'),
('Priya', 'Singh', '9765432109', 'priya.singh@gmail.com', 'Bandra, Mumbai', '2002-12-12', '456745674567'),
('Arjun', 'Deshmukh', '9845123789', 'arjun.d@gmail.com', 'Parel, Mumbai', '2005-01-01', '567856785678'),
('Sneha', 'Rao', '9834598765', 'sneha.rao@gmail.com', 'Chembur, Mumbai', '2003-07-30', '678967896789'),
('Manav', 'Kale', '9823456789', 'manav.kale@gmail.com', 'Dadar, Mumbai', '2004-10-10', '789078907890'),
('Aisha', 'Khan', '9812345678', 'aisha.khan@gmail.com', 'Kurla, Mumbai', '2005-03-03', '890189018901'),
('Rahul', 'Joshi', '9825678901', 'rahul.j@gmail.com', 'Borivali, Mumbai', '2002-09-09', '901290129012'),
('Meera', 'Nair', '9876501234', 'meera.nair@gmail.com', 'Ghatkopar, Mumbai', '2003-11-11', '912391239123');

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


-- order item table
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

INSERT INTO Manages VALUES
(1, 1),
(7, 7),
(10, 10);

INSERT INTO Assigned_To VALUES
(2, 1),
(4, 2),
(5, 3),
(6, 4),
(8, 5);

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




