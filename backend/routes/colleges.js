const express = require('express');
const College = require('../models/College');
const router = express.Router();

// GET /colleges (with filters)
router.get('/', async (req, res) => {
  try {
    const { location, course, minFee, maxFee, search, sort } = req.query;
    let query = {};

    if (location) query.location = location;
    if (course) query.course = course;
    if (minFee && maxFee) query.fee = { $gte: minFee, $lte: maxFee };
    if (search) query.name = { $regex: search, $options: 'i' };

    let colleges = await College.find(query);

    if (sort === 'low') colleges = colleges.sort((a, b) => a.fee - b.fee);
    if (sort === 'high') colleges = colleges.sort((a, b) => b.fee - a.fee);

    res.json(colleges);
  } catch (err) {
    res.status(500).json({ error: 'Server error' });
  }
});

module.exports = router;
