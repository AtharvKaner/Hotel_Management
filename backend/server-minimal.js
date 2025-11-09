const express = require('express');
const app = express();
const PORT = 5000;

app.get('/', (req, res) => {
  console.log('Request received');
  res.json({ message: 'Server is working' });
});

const server = app.listen(PORT, '0.0.0.0', () => {
  console.log(`Minimal server running on port ${PORT}`);
});

server.on('error', (error) => {
  console.error('Server error:', error);
});

// Keep the process alive
setInterval(() => {
  console.log('Server is still alive...');
}, 5000);
