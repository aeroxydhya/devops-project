const express = require('express');
const app = express();

app.use(express.json());

app.get('/', (req, res) => {
    res.send('DevOps Pipeline Running');
});

app.get('/api/users', (req, res) => {
    res.json([{ name: "Aaradhya" }]);
});

module.exports = app;