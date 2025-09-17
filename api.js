const express = require('express');
const cors = require('cors'); 
const app = express();
const port = 3000;

app.use(cors());

const data = [
    { id: 1, name: 'Ali' },
    { id: 2, name: 'Sara' },
    { id: 3, name: 'Reza' },
];

app.get('/api/data', (req, res) => {
    res.json(data);
});

app.listen(port, () => {
    console.log(`Server is running at http://localhost:${port}`);
});
