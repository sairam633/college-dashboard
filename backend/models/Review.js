const mongoose = require('mongoose');

const ReviewSchema = new mongoose.Schema({
  college: String,
  rating: Number,
  comment: String
}, { timestamps: true });

module.exports = mongoose.model('Review', ReviewSchema);
