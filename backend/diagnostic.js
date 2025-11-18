const http = require('http');

console.log('🔍 Complete System Diagnostic\n');
console.log('='.repeat(70));

async function runTests() {
  // Test 1: Check if backend is running
  console.log('\n1️⃣ Checking Backend Server...');
  try {
    await makeRequest('GET', '/');
    console.log('   ✅ Backend server is running on port 5000');
  } catch (error) {
    console.log('   ❌ Backend server is NOT running');
    console.log('   Fix: Run "npm start" in backend folder');
    return;
  }

  // Test 2: Test Registration
  console.log('\n2️⃣ Testing Registration...');
  try {
    const response = await makeRequest('POST', '/api/auth/register', {
      username: 'New User',
      email: 'newuser' + Date.now() + '@test.com',
      phone: '9999' + Date.now().toString().slice(-6),
      password: 'test123'
    });
    if (response.success) {
      console.log('   ✅ Registration working - User ID:', response.data.customerId);
    } else {
      console.log('   ⚠️ Registration response:', response.message);
    }
  } catch (error) {
    console.log('   ❌ Registration failed:', error.message);
  }

  // Test 3: Test Login
  console.log('\n3️⃣ Testing Login...');
  try {
    const response = await makeRequest('POST', '/api/auth/login', {
      email: 'test@example.com',
      password: 'password123'
    });
    if (response.success) {
      console.log('   ✅ Login working - Customer:', response.data.username);
    } else {
      console.log('   ⚠️ Login response:', response.message);
    }
  } catch (error) {
    console.log('   ❌ Login failed:', error.message);
  }

  // Test 4: Test Available Rooms
  console.log('\n4️⃣ Testing Available Rooms...');
  try {
    const response = await makeRequest('GET', '/api/bookings/rooms/1?checkIn=2025-12-01&checkOut=2025-12-03');
    if (response.success) {
      console.log(`   ✅ Rooms endpoint working - Found ${response.count} available rooms`);
    } else {
      console.log('   ⚠️ Rooms response:', response.message);
    }
  } catch (error) {
    console.log('   ❌ Rooms failed:', error.message);
  }

  // Test 5: Check Database Connection
  console.log('\n5️⃣ Testing Database...');
  try {
    const response = await makeRequest('GET', '/api/hotels');
    if (response.success) {
      console.log(`   ✅ Database connected - Found ${response.data.length} hotels`);
    } else {
      console.log('   ⚠️ Database response:', response.message);
    }
  } catch (error) {
    console.log('   ❌ Database failed:', error.message);
  }

  console.log('\n' + '='.repeat(70));
  console.log('✅ Diagnostic Complete!\n');
}

function makeRequest(method, path, body) {
  return new Promise((resolve, reject) => {
    const postData = body ? JSON.stringify(body) : null;
    
    const options = {
      hostname: 'localhost',
      port: 5000,
      path: path,
      method: method,
      headers: {
        'Content-Type': 'application/json',
        ...(postData && { 'Content-Length': Buffer.byteLength(postData) })
      }
    };

    const req = http.request(options, (res) => {
      let data = '';
      res.on('data', (chunk) => { data += chunk; });
      res.on('end', () => {
        try {
          resolve(JSON.parse(data));
        } catch {
          resolve({ success: false, message: 'Invalid response' });
        }
      });
    });

    req.on('error', reject);
    if (postData) req.write(postData);
    req.end();
  });
}

runTests();
