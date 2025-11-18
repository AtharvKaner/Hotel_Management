const http = require('http');

const options = {
  hostname: 'localhost',
  port: 5000,
  path: '/api/hotels',
  method: 'GET'
};

const req = http.request(options, (res) => {
  let data = '';

  res.on('data', (chunk) => {
    data += chunk;
  });

  res.on('end', () => {
    const json = JSON.parse(data);
    console.log(`\nTotal hotels returned: ${json.count}\n`);
    console.log('Hotels from API:');
    json.data.forEach((hotel, i) => {
      console.log(`${i + 1}. ${hotel.name} (ID: ${hotel.hotel_id}) - ${hotel.location}`);
    });
    process.exit(0);
  });
});

req.on('error', (error) => {
  console.error('Error:', error);
  process.exit(1);
});

req.end();
