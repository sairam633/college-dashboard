const mongoose = require('mongoose');

const FavoriteSchema = new mongoose.Schema({
  collegeId: String,
  name: String,
  location: String,
  course: String,
  fee: Number
});

module.exports = mongoose.model('Favorite', FavoriteSchema);
