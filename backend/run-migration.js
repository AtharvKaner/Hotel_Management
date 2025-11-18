const http = require('http');

console.log('Running database migration...\n');

const options = {
  hostname: 'localhost',
  port: 5000,
  path: '/api/migrate/migrate',
  method: 'POST',
  headers: {
    'Content-Type': 'application/json'
  }
};

const req = http.request(options, (res) => {
  let data = '';

  res.on('data', (chunk) => {
    data += chunk;
  });

  res.on('end', () => {
    try {
      const response = JSON.parse(data);
      
      console.log('Migration Status:', res.statusCode === 200 ? '✅ Success' : '❌ Failed');
      console.log('\nResults:');
      if (response.results) {
        response.results.forEach(result => console.log('  ' + result));
      }
      
      if (response.schema) {
        console.log('\nUpdated Customer Table Schema:');
        console.log('='.repeat(70));
        response.schema.forEach(col => {
          console.log(`${col.field.padEnd(20)} | ${col.type.padEnd(20)} | Null: ${col.null.padEnd(5)}`);
        });
      }
      
      if (!response.success) {
        console.log('\n❌ Error:', response.message);
        if (response.error) {
          console.log('Details:', response.error);
        }
      }
    } catch (error) {
      console.error('❌ Error parsing response:', error.message);
      console.error('Raw response:', data);
    }
  });
});

req.on('error', (error) => {
  console.error('❌ Request failed:', error.message);
  console.error('Make sure the server is running on port 5000');
});

req.end();
