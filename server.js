// Import Express.js and the path module
const express = require('express');
const path = require('path');

// Create an Express application
const app = express();
const port = 3000; // Define the port number

// Set up a route to serve the HTML file
// When a user visits the root URL ('/'), the server will send the index.html file
app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'index.html'));
});

// Start the server and listen for incoming requests
app.listen(port, '0.0.0.0', () => {
  console.log(`Server is running on port ${port}`);
  console.log('You can access it from this computer at: http://localhost:3000');
  console.log('You can also access it from other devices on the same network using your IP address, for example: http://172.20.10.5:3000');
});
