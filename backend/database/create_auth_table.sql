-- Create a separate authentication table that hotel_admin can create
CREATE TABLE IF NOT EXISTS customer_auth (
    Auth_ID INT AUTO_INCREMENT PRIMARY KEY,
    Customer_ID INT NOT NULL,
    Password VARCHAR(255) NOT NULL,
    Created_At TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    Updated_At TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    UNIQUE KEY unique_customer (Customer_ID)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- Add foreign key constraint
ALTER TABLE customer_auth 
ADD CONSTRAINT fk_customer_auth 
FOREIGN KEY (Customer_ID) REFERENCES customer(Customer_ID) 
ON DELETE CASCADE 
ON UPDATE CASCADE;
