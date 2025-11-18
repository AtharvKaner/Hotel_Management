// Test the booking system
async function testBookingSystem() {
  const baseURL = 'http://localhost:5000/api/bookings';
  
  console.log('🧪 Testing Booking System\n');
  
  // Test 1: Get available rooms for a hotel
  console.log('1️⃣ Testing: Get available rooms for Hotel ID 1...');
  try {
    const response = await fetch(`${baseURL}/rooms/1?checkIn=2025-11-15&checkOut=2025-11-17`);
    const data = await response.json();
    console.log('✅ Response:', data);
    console.log(`Found ${data.count} available rooms`);
    console.log('Room types:', Object.keys(data.grouped || {}));
    console.log('');
  } catch (error) {
    console.error('❌ Failed:', error.message);
  }
  
  // Test 2: Create a booking
  console.log('2️⃣ Testing: Create a new booking...');
  try {
    const bookingData = {
      roomId: 11, // Room 103 - Standard (Available)
      customerId: 1, // Atharv Patil
      checkIn: '2025-11-20',
      checkOut: '2025-11-22'
    };
    
    const response = await fetch(baseURL, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(bookingData)
    });
    
    const data = await response.json();
    console.log('✅ Booking created:', data);
    
    if (data.success) {
      console.log(`Booking ID: ${data.data.Booking_ID}`);
      console.log(`Room: ${data.data.room_type} - ${data.data.Room_No}`);
      console.log(`Hotel: ${data.data.hotel_name}`);
      console.log(`Status: ${data.data.Status}`);
    }
    console.log('');
  } catch (error) {
    console.error('❌ Failed:', error.message);
  }
  
  // Test 3: Get all bookings
  console.log('3️⃣ Testing: Get all bookings...');
  try {
    const response = await fetch(baseURL);
    const data = await response.json();
    console.log(`✅ Found ${data.count} total bookings`);
    console.log('Recent booking:', data.data[0]);
    console.log('');
  } catch (error) {
    console.error('❌ Failed:', error.message);
  }
  
  console.log('✅ All booking tests completed!');
}

testBookingSystem();
