// Test authentication endpoints
async function testAuth() {
  const baseURL = 'http://localhost:5000/api/auth';
  
  console.log('🧪 Testing Authentication API\n');
  
  // Test 1: Register a new user
  console.log('1️⃣ Testing Registration...');
  try {
    const registerResponse = await fetch(`${baseURL}/register`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        username: 'Test User',
        email: 'test@example.com',
        phone: '1234567890',
        password: 'password123'
      })
    });
    const registerData = await registerResponse.json();
    console.log('Register response:', registerData);
    console.log('');
  } catch (error) {
    console.error('❌ Registration failed:', error.message);
  }
  
  // Test 2: Login with the user
  console.log('2️⃣ Testing Login...');
  try {
    const loginResponse = await fetch(`${baseURL}/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        email: 'test@example.com',
        password: 'password123'
      })
    });
    const loginData = await loginResponse.json();
    console.log('Login response:', loginData);
    console.log('');
  } catch (error) {
    console.error('❌ Login failed:', error.message);
  }
  
  // Test 3: Login with wrong password
  console.log('3️⃣ Testing Login with wrong password...');
  try {
    const wrongLoginResponse = await fetch(`${baseURL}/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        email: 'test@example.com',
        password: 'wrongpassword'
      })
    });
    const wrongLoginData = await wrongLoginResponse.json();
    console.log('Wrong password response:', wrongLoginData);
    console.log('');
  } catch (error) {
    console.error('❌ Test failed:', error.message);
  }
  
  console.log('✅ All tests completed!');
}

testAuth();
