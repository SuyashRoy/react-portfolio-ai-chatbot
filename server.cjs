const express = require('express');
const cors = require('cors');
const path = require('path');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());

// Serve static files from the React app
app.use(express.static(path.join(__dirname, 'dist')));

// /api/chat and /api/contact live in api/ as Vercel serverless functions.
// Mount the same handlers here so local dev runs exactly what production runs.
const mount = (route, file) =>
  app.all(route, async (req, res) => (await import(`./api/${file}`)).default(req, res));
mount('/api/chat', 'chat.js');
mount('/api/contact', 'contact.js');

// Basic route for testing
app.get('/', (req, res) => {
  res.json({ message: 'Server is running!' });
});

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
