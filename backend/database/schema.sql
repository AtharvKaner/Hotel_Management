-- Hotel Management System Database Schema
-- Run this script to create all necessary tables

CREATE DATABASE IF NOT EXISTS hotel_management_system;
USE hotel_management_system;

-- Hotel Table
CREATE TABLE IF NOT EXISTS Hotel (
    hotel_id INT PRIMARY KEY AUTO_INCREMENT,
    name VARCHAR(255) NOT NULL,
    location VARCHAR(255) NOT NULL,
    description TEXT,
    rating DECIMAL(2,1) DEFAULT 0.0,
    reviews INT DEFAULT 0,
    price_per_night DECIMAL(10,2) NOT NULL,
    image_url VARCHAR(500),
    amenities TEXT, -- JSON string of amenities
    total_rooms INT DEFAULT 0,
    check_in_time VARCHAR(50) DEFAULT '3:00 PM',
    check_out_time VARCHAR(50) DEFAULT '11:00 AM',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

-- Room Table
CREATE TABLE IF NOT EXISTS Room (
    room_id INT PRIMARY KEY AUTO_INCREMENT,
    hotel_id INT NOT NULL,
    room_number VARCHAR(50) NOT NULL,
    room_type VARCHAR(100) NOT NULL,
    price_per_night DECIMAL(10,2) NOT NULL,
    size VARCHAR(50),
    beds VARCHAR(100),
    max_guests INT DEFAULT 2,
    status ENUM('available', 'occupied', 'maintenance') DEFAULT 'available',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (hotel_id) REFERENCES Hotel(hotel_id) ON DELETE CASCADE,
    UNIQUE KEY unique_room (hotel_id, room_number)
);

-- Customer Table
CREATE TABLE IF NOT EXISTS Customer (
    customer_id INT PRIMARY KEY AUTO_INCREMENT,
    name VARCHAR(255) NOT NULL,
    email VARCHAR(255) NOT NULL UNIQUE,
    phone VARCHAR(20),
    address TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

-- Booking Table
CREATE TABLE IF NOT EXISTS Booking (
    booking_id INT PRIMARY KEY AUTO_INCREMENT,
    booking_number VARCHAR(50) UNIQUE NOT NULL,
    hotel_id INT NOT NULL,
    room_id INT,
    customer_id INT NOT NULL,
    check_in DATE NOT NULL,
    check_out DATE NOT NULL,
    guests INT NOT NULL,
    total_price DECIMAL(10,2) NOT NULL,
    special_requests TEXT,
    status ENUM('pending', 'confirmed', 'cancelled', 'completed') DEFAULT 'confirmed',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (hotel_id) REFERENCES Hotel(hotel_id) ON DELETE CASCADE,
    FOREIGN KEY (room_id) REFERENCES Room(room_id) ON DELETE SET NULL,
    FOREIGN KEY (customer_id) REFERENCES Customer(customer_id) ON DELETE CASCADE
);

-- Payment Table
CREATE TABLE IF NOT EXISTS Payment (
    payment_id INT PRIMARY KEY AUTO_INCREMENT,
    booking_id INT NOT NULL,
    amount DECIMAL(10,2) NOT NULL,
    payment_method VARCHAR(50),
    payment_status ENUM('pending', 'completed', 'failed', 'refunded') DEFAULT 'pending',
    transaction_id VARCHAR(255),
    payment_date TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (booking_id) REFERENCES Booking(booking_id) ON DELETE CASCADE
);

-- Wishlist Table
CREATE TABLE IF NOT EXISTS Wishlist (
    wishlist_id INT PRIMARY KEY AUTO_INCREMENT,
    customer_id INT NOT NULL,
    hotel_id INT NOT NULL,
    added_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (customer_id) REFERENCES Customer(customer_id) ON DELETE CASCADE,
    FOREIGN KEY (hotel_id) REFERENCES Hotel(hotel_id) ON DELETE CASCADE,
    UNIQUE KEY unique_wishlist (customer_id, hotel_id)
);

-- Create indexes for better performance
CREATE INDEX idx_hotel_location ON Hotel(location);
CREATE INDEX idx_hotel_rating ON Hotel(rating);
CREATE INDEX idx_hotel_price ON Hotel(price_per_night);
CREATE INDEX idx_room_status ON Room(status);
CREATE INDEX idx_booking_dates ON Booking(check_in, check_out);
CREATE INDEX idx_booking_status ON Booking(status);
CREATE INDEX idx_customer_email ON Customer(email);

-- Insert sample data
INSERT INTO Hotel (name, location, description, rating, reviews, price_per_night, image_url, amenities, total_rooms) VALUES
('The Grand Palace Hotel', 'New York, USA', 'Experience luxury at its finest in the heart of Manhattan. Our five-star hotel offers breathtaking city views and world-class amenities.', 4.8, 1240, 350.00, 'https://images.unsplash.com/photo-1566073771259-6a8506099945?w=800', '["Free WiFi", "Pool", "Spa", "Restaurant", "Gym", "Room Service"]', 250),
('Seaside Paradise Resort', 'Maldives', 'Escape to a tropical paradise with crystal-clear waters and pristine beaches. Perfect for honeymoons and romantic getaways.', 4.9, 890, 650.00, 'https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?w=800', '["Free WiFi", "Beach Access", "Water Sports", "Spa", "Restaurant", "Bar"]', 120),
('Mountain View Lodge', 'Swiss Alps, Switzerland', 'Nestled in the majestic Swiss Alps, offering spectacular mountain views and world-class skiing facilities.', 4.7, 650, 420.00, 'https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?w=800', '["Free WiFi", "Ski Access", "Fireplace", "Restaurant", "Bar", "Spa"]', 80),
('Urban Boutique Hotel', 'Tokyo, Japan', 'Modern design meets traditional Japanese hospitality in the heart of Tokyo''s vibrant district.', 4.6, 1050, 280.00, 'https://images.unsplash.com/photo-1551882547-ff40c63fe5fa?w=800', '["Free WiFi", "Restaurant", "Bar", "Gym", "Business Center"]', 150),
('Desert Oasis Hotel', 'Dubai, UAE', 'Luxury redefined in the heart of Dubai with stunning architecture and unparalleled service.', 4.8, 780, 550.00, 'https://images.unsplash.com/photo-1512453979798-5ea266f8880c?w=800', '["Free WiFi", "Pool", "Spa", "Restaurant", "Gym", "Concierge"]', 300),
('Historic City Inn', 'Rome, Italy', 'Stay in a beautifully restored historic building near Rome''s most iconic landmarks.', 4.5, 920, 320.00, 'https://images.unsplash.com/photo-1445019980597-93fa8acb246c?w=800', '["Free WiFi", "Restaurant", "Bar", "Terrace", "Concierge"]', 60);
