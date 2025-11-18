const db = require('./config/database');

async function testCustomerBookings() {
  try {
    const customerId = 11; // Test user
    
    console.log('\n=== Testing Customer Bookings API ===\n');
    console.log(`Fetching bookings for Customer ID: ${customerId}`);
    
    // Try the view query first
    let bookings;
    try {
      console.log('\nTrying Booking_Details view...');
      [bookings] = await db.query(`
        SELECT * FROM Booking_Details 
        WHERE Customer_ID = ?
        ORDER BY Check_in DESC
      `, [customerId]);
      console.log('✅ Booking_Details view exists and returned data');
    } catch (viewError) {
      console.log('❌ Booking_Details view not found, using manual query...');
      
      // Manual join query
      [bookings] = await db.query(`
        SELECT 
          b.Booking_ID,
          b.Check_in,
          b.Check_out,
          b.Status,
          h.Name as Hotel_Name,
          h.Location as Hotel_Location,
          h.Contact_Number as Hotel_Contact,
          r.Room_No,
          r.Type as Room_Type,
          r.Price as Room_Price,
          CONCAT(c.First_Name, ' ', c.Last_Name) as Customer_Name,
          c.Email as Customer_Email,
          c.Phone as Customer_Phone,
          p.Amount as Payment_Amount,
          p.Method as Payment_Method,
          p.Payment_Date
        FROM booking b
        JOIN room r ON b.Room_ID = r.Room_ID
        JOIN hotel h ON r.Hotel_ID = h.Hotel_ID
        JOIN customer c ON b.Customer_ID = c.Customer_ID
        LEFT JOIN payment p ON b.Booking_ID = p.Booking_ID
        WHERE b.Customer_ID = ?
        ORDER BY b.Check_in DESC
      `, [customerId]);
      console.log('✅ Manual query executed successfully');
    }
    
    console.log(`\nFound ${bookings.length} booking(s)\n`);
    
    if (bookings.length > 0) {
      console.log('=== Booking Details ===\n');
      bookings.forEach((booking, index) => {
        console.log(`Booking #${index + 1}:`);
        console.log(`  Booking ID: ${booking.Booking_ID}`);
        console.log(`  Hotel Name: ${booking.Hotel_Name || 'NOT FOUND'}`);
        console.log(`  Hotel Location: ${booking.Hotel_Location || 'NOT FOUND'}`);
        console.log(`  Room Number: ${booking.Room_No || 'NOT FOUND'}`);
        console.log(`  Room Type: ${booking.Room_Type || 'NOT FOUND'}`);
        console.log(`  Room Price: ₹${booking.Room_Price || 'NOT FOUND'}`);
        console.log(`  Check-in: ${booking.Check_in}`);
        console.log(`  Check-out: ${booking.Check_out}`);
        console.log(`  Status: ${booking.Status}`);
        console.log(`  Payment Amount: ₹${booking.Payment_Amount || 'Not paid'}`);
        console.log(`  Payment Method: ${booking.Payment_Method || 'N/A'}`);
        console.log('');
      });
      
      // Check if critical fields are present
      const firstBooking = bookings[0];
      console.log('=== Field Validation ===');
      console.log(`Hotel_Name present: ${firstBooking.Hotel_Name ? '✅' : '❌'}`);
      console.log(`Room_Price present: ${firstBooking.Room_Price ? '✅' : '❌'}`);
      console.log(`Room_No present: ${firstBooking.Room_No ? '✅' : '❌'}`);
      console.log(`Room_Type present: ${firstBooking.Room_Type ? '✅' : '❌'}`);
    } else {
      console.log('No bookings found for this customer.');
    }
    
    process.exit(0);
  } catch (error) {
    console.error('❌ Error:', error.message);
    process.exit(1);
  }
}

testCustomerBookings();
