
const express = require("express");

const app = express();
const PORT = process.env.PORT || 3000;

// Homepage route
app.get("/", (req, res) => {
    res.send(`
        <h1>Evora</h1>
        <p>Move better, Look sharper.</p>
    `);
});

// Start the server
app.listen(PORT, () => {
    console.log(`Evora server running at http://localhost:${PORT}`);
});
