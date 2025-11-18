require('dotenv').config();
const db = require('./config/database');

db.query('SELECT Hotel_ID, Name, Location FROM hotel ORDER BY Hotel_ID')
  .then(([rows]) => {
    console.log(`\nTotal hotels in database: ${rows.length}\n`);
    console.log('All hotels:');
    rows.forEach(h => console.log(`${h.Hotel_ID}: ${h.Name} - ${h.Location}`));
    process.exit();
  })
  .catch(err => {
    console.error(err);
    process.exit(1);
  });
