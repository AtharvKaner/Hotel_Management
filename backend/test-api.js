const http = require('http');

const options = {
  hostname: 'localhost',
  port: 5000,
  path: '/api/hotels',
  method: 'GET',
  timeout: 5000
};

const req = http.request(options, (res) => {
  console.log(`Status: ${res.statusCode}`);
  
  let data = '';
  res.on('data', (chunk) => {
    data += chunk;
  });
  
  res.on('end', () => {
    try {
      const json = JSON.parse(data);
      console.log('\n✅ API Response:');
      console.log('Success:', json.success);
      console.log('Count:', json.count);
      console.log('\n📋 First Hotel:');
      console.log(JSON.stringify(json.data[0], null, 2));
      process.exit(0);
    } catch (e) {
      console.error('❌ Error parsing JSON:', e.message);
      console.log('Raw response:', data);
      process.exit(1);
    }
  });
});

req.on('error', (error) => {
  console.error('❌ Request error:', error.message);
  process.exit(1);
});

req.on('timeout', () => {
  console.error('❌ Request timeout');
  req.destroy();
  process.exit(1);
});

req.end();
