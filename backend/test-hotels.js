// Quick test to check how many hotels are returned
fetch('http://localhost:5000/api/hotels')
  .then(res => res.json())
  .then(data => {
    console.log('Total hotels:', data.count);
    console.log('Hotels:', data.data);
    data.data.forEach((hotel, i) => {
      console.log(`${i + 1}. ${hotel.name} (ID: ${hotel.hotel_id}) - ${hotel.location}`);
    });
  })
  .catch(err => console.error('Error:', err));
