const mongoose = require('mongoose');

const CollegeSchema = new mongoose.Schema({
  name: { type: String, required: true },
  location: String,
  course: String,
  fee: Number
});

module.exports = mongoose.model('College', CollegeSchema);
