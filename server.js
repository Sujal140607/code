const express = require('express');
const app = express(); // instance of express

app.get('/', (req, res) => {
    res.send('Hello, World!');
});

app.get('/about', (req, res) => {
    res.send('About Us');
});

app.listen(3000) // Start the server on port 3000