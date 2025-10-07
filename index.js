const express = require('express');

const app =express();

const PORT = 3000;

app.get('/api/greeting', (req, res) => {
    res.json({ message: "Hello from my Node.js API! 👋"});
});

app.listen(PORT , () => {
    console.log(`Server is running on http://localhost:${PORT}`);
})