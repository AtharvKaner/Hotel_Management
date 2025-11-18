require('dotenv').config();
const db = require('./config/database');

async function checkRecentUsers() {
  try {
    console.log('Checking database for recent users...\n');
    
    const [customers] = await db.query(
      'SELECT Customer_ID, First_Name, Last_Name, Email, Phone, Password FROM customer ORDER BY Customer_ID DESC LIMIT 10'
    );
    
    console.log('📊 Recent customers in database:');
    console.table(customers);
    
    console.log(`\n✅ Total customers shown: ${customers.length}`);
    console.log('\n💡 When users sign up through the login page:');
    console.log('   1. Their data is saved to the customer table');
    console.log('   2. They receive a success message');
    console.log('   3. They are redirected to the home page');
    console.log('   4. Their info is stored in localStorage');
    
    process.exit(0);
  } catch (error) {
    console.error('❌ Error:', error.message);
    process.exit(1);
  }
}

checkRecentUsers();
