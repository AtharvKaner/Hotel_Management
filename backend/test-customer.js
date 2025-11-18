require('dotenv').config();
const db = require('./config/database');

async function checkCustomerTable() {
  try {
    console.log('✅ Connected to database');
    
    // Check table structure
    const [structure] = await db.query('DESCRIBE customer');
    console.log('\nCustomer table structure:');
    structure.forEach(col => {
      console.log(`  - ${col.Field}: ${col.Type} ${col.Null === 'NO' ? 'NOT NULL' : ''} ${col.Key}`);
    });
    
    // Check if there are any customers
    const [customers] = await db.query('SELECT * FROM customer LIMIT 5');
    console.log(`\n✅ Found ${customers.length} customers`);
    if (customers.length > 0) {
      console.log('First customer:', customers[0]);
    }
    
    process.exit(0);
  } catch (error) {
    console.error('❌ Error:', error.message);
    process.exit(1);
  }
}

checkCustomerTable();
