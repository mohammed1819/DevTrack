require('dotenv').config();
const express = require('express');
const connectDB = require('./config/db');
const authRoutes = require('./routes/authRoutes');

const app = express();
const port = process.env.PORT || 5000;

// Enable JSON parsing
app.use(express.json());

// Connect to MongoDB before starting the server
connectDB()
  .then(() => {
    // Server starts only after a successful connection
    app.listen(port, () => {
      console.log(`Server running on port ${port}`);
    });
  })
  .catch((error) => {
    console.error(`Failed to connect to MongoDB: ${error.message}`);
    process.exit(1);
  });

// Simple GET route at /api/health
app.get('/api/health', (req, res) => {
  res.json({ status: 'OK', message: 'Server is healthy' });
});

// Mount auth routes at /api/auth
app.use('/api/auth', authRoutes);

module.exports = app;
