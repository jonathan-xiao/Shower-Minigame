const express = require('express');
const fs = require('fs');
const path = require('path');

const app = express();
const PORT = 3000;

// Serve static files from public folder
app.use(express.static('public'));

// Serve images folder
app.use('/images', express.static(path.join(__dirname, 'images')));

// Endpoint to list all images
app.get('/images-list', (req, res) => {
  const imagesDir = path.join(__dirname, 'images');
  fs.readdir(imagesDir, (err, files) => {
    if (err) return res.status(500).json({ error: 'Cannot read images folder' });
    const images = files
      .filter(f => /\.(jpe?g)$/i.test(f))
      .map(f => `/images/${f}`);
    res.json(images);
  });
});

app.listen(PORT, () => console.log(`Server running at http://localhost:${PORT}`));


