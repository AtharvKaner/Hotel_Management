const db = require('./config/database');

async function checkCustomerSchema() {
  try {
    const [columns] = await db.query(
      "SHOW COLUMNS FROM customer"
    );
    
    console.log('Customer Table Schema:');
    console.log('='.repeat(60));
    columns.forEach(col => {
      console.log(`${col.Field.padEnd(20)} | ${col.Type.padEnd(20)} | ${col.Null} | ${col.Key}`);
    });
    
    console.log('\n' + '='.repeat(60));
    console.log('\nSample Customer Data:');
    const [customers] = await db.query('SELECT * FROM customer LIMIT 2');
    console.log(JSON.stringify(customers, null, 2));
    
    process.exit(0);
  } catch (error) {
    console.error('Error:', error.message);
    process.exit(1);
  }
}

checkCustomerSchema();
