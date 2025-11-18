const db = require('./config/database');

async function checkPaymentTable() {
  try {
    console.log('=== Checking Payment Table Structure ===\n');
    
    // Describe payment table
    const [columns] = await db.query('DESCRIBE payment');
    
    console.log('Payment table columns:');
    columns.forEach(col => {
      console.log(`  - ${col.Field} (${col.Type})`);
    });
    
    console.log('\n=== Sample Payment Data ===\n');
    const [payments] = await db.query('SELECT * FROM payment LIMIT 3');
    
    if (payments.length > 0) {
      console.log(`Found ${payments.length} payment(s):`);
      payments.forEach((p, i) => {
        console.log(`\nPayment #${i + 1}:`);
        Object.keys(p).forEach(key => {
          console.log(`  ${key}: ${p[key]}`);
        });
      });
    } else {
      console.log('No payments found in the table');
    }
    
    process.exit(0);
  } catch (error) {
    console.error('Error:', error.message);
    process.exit(1);
  }
}

checkPaymentTable();
