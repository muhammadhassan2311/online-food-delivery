const express = require('express');
const mongoose = require('mongoose');

const app = express();
const PORT = process.env.PORT || 3000;

// Fallback to local MongoDB if environment variable is not set
const mongoURI = process.env.MONGO_URI || 'mongodb://localhost:27017/foodDeliveryDB';

// Connect to MongoDB
mongoose.connect(mongoURI)
  .then(() => {
    console.log('✅ Successfully connected to MongoDB!');
  })
  .catch((err) => {
    console.error('❌ MongoDB connection error:', err);
  });

// Simple root route to verify the web app is running
app.get('/', (req, res) => {
  res.send('<h1>Online Food Delivery Web Application is Up and Running by Muhammad Hassan!</h1>');
});

// Start the server
app.listen(PORT, () => {
  console.log(`🚀 Server is listening on port ${PORT}`);
});