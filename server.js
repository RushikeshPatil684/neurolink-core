const express = require('express');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;

// Serve static files from public directory
app.use(express.static(path.join(__dirname, 'public')));

// Unlock route - checks for the secret code
app.get('/unlock', (req, res) => {
  const code = req.query.code;
  
  if (code === 'mindflayer1984') {
    res.status(200).send('FLAG{HAWKINS_LABYRINTH_BREACHED}');
  } else {
    res.status(403).send('Forbidden');
  }
});

// Start server
app.listen(PORT, () => {
  console.log(`Hawkins Labyrinth running on port ${PORT}`);
});

