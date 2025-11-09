const express = require('express');
const cors = require('cors');

const app = express();

app.use(cors());
app.use(express.json());

app.get('/', (req, res) => {
  res.json({ message: 'Test server working' });
});

app.get('/api/hotels', async (req, res) => {
  try {
    const mysql = require('mysql2/promise');
    const conn = await mysql.createConnection({
      host: 'localhost',
      user: 'root',
      password: 'SQLdbms@1',
      database: 'hotel_management_system'
    });

    const [hotels] = await conn.query('SELECT * FROM hotel LIMIT 5');
    await conn.end();

    res.json({
      success: true,
      count: hotels.length,
      data: hotels
    });
  } catch (error) {
    console.error('Error:', error);
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
});

const PORT = 5000;
app.listen(PORT, () => {
  console.log(`✅ Test server running on port ${PORT}`);
});
