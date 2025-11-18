const db = require('./config/database');

async function addPasswordColumn() {
  try {
    console.log('Adding Password column to Customer table...\n');
    
    // Check if column already exists
    const [columns] = await db.query(
      "SHOW COLUMNS FROM customer LIKE 'Password'"
    );
    
    if (columns.length > 0) {
      console.log('✅ Password column already exists!');
      process.exit(0);
      return;
    }
    
    // Add Password column
    await db.query(
      'ALTER TABLE customer ADD COLUMN Password VARCHAR(255)'
    );
    
    console.log('✅ Password column added successfully!');
    
    // Set default password for existing customers
    await db.query(
      "UPDATE customer SET Password = 'password123' WHERE Password IS NULL"
    );
    
    console.log('✅ Default password set for existing customers');
    console.log('\n📝 Note: All existing customers have password: password123');
    console.log('   They should change it after first login.\n');
    
    // Show updated schema
    const [updatedColumns] = await db.query('SHOW COLUMNS FROM customer');
    console.log('Updated Customer Table Schema:');
    console.log('='.repeat(70));
    updatedColumns.forEach(col => {
      console.log(`${col.Field.padEnd(20)} | ${col.Type.padEnd(20)} | Null: ${col.Null.padEnd(5)} | Key: ${col.Key}`);
    });
    
    process.exit(0);
  } catch (error) {
    console.error('❌ Error:', error.message);
    process.exit(1);
  }
}

addPasswordColumn();
