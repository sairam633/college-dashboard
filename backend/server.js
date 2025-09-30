require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');

const collegesRoute = require('./routes/colleges');
const reviewsRoute = require('./routes/reviews');
const favoritesRoute = require('./routes/favorites');

const app = express();
app.use(cors());
app.use(express.json());

app.use('/api/colleges', collegesRoute);
app.use('/api/reviews', reviewsRoute);
app.use('/api/favorites', favoritesRoute);

const PORT = process.env.PORT || 5000;
const MONGO_URI = process.env.MONGO_URI;

mongoose.connect(MONGO_URI)
  .then(() => {
    console.log('✅ MongoDB connected');
    app.listen(PORT, () => console.log(`🚀 Server running on port ${PORT}`));
  })
  .catch(err => console.error('MongoDB connection error:', err.message));
