const db = require('./config/database');

async function addImageUrlColumn() {
  try {
    console.log('=== Adding image_url column to hotel table ===\n');
    
    // Check if column already exists
    const [columns] = await db.query("SHOW COLUMNS FROM hotel LIKE 'image_url'");
    
    if (columns.length > 0) {
      console.log('✅ image_url column already exists');
    } else {
      // Add the column
      await db.query('ALTER TABLE hotel ADD COLUMN image_url VARCHAR(255) AFTER Email');
      console.log('✅ image_url column added successfully');
    }
    
    console.log('\n=== Updating Taj Mahal Palace with image ===\n');
    
    // Update Taj Mahal Palace hotel with the image
    await db.query(
      "UPDATE hotel SET image_url = ? WHERE Name = ?",
      ['/images/taj_mahal_palace.jpg', 'The Taj Mahal Palace']
    );
    
    console.log('✅ Taj Mahal Palace image updated');
    
    // Verify the update
    const [hotel] = await db.query("SELECT * FROM hotel WHERE Name = 'The Taj Mahal Palace'");
    
    if (hotel.length > 0) {
      console.log('\n=== Verification ===');
      console.log(`Hotel: ${hotel[0].Name}`);
      console.log(`Image URL: ${hotel[0].image_url}`);
    }
    
    process.exit(0);
  } catch (error) {
    console.error('❌ Error:', error.message);
    process.exit(1);
  }
}

addImageUrlColumn();
