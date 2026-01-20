const express = require('express');
const app = express(); // instance of express

app.get('/', (req, res) => {
    res.send('Hello, World!');
});

app.get('/about', (req, res) => {
    res.send('About Us');
});

app.get('/home', (req, res) => {
    res.send('Home Page');
});

app.listen(3000) // Start the server on port 3000