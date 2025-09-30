const express = require('express');
const Favorite = require('../models/Favorite');
const router = express.Router();

router.post('/', async (req, res) => {
  try {
    const favorite = new Favorite(req.body);
    await favorite.save();
    res.json(favorite);
  } catch {
    res.status(500).json({ error: 'Failed to save favorite' });
  }
});

router.get('/', async (req, res) => {
  try {
    const favorites = await Favorite.find();
    res.json(favorites);
  } catch {
    res.status(500).json({ error: 'Failed to fetch favorites' });
  }
});

router.delete('/:id', async (req, res) => {
  try {
    await Favorite.findByIdAndDelete(req.params.id);
    res.json({ message: 'Removed from favorites' });
  } catch {
    res.status(500).json({ error: 'Failed to remove favorite' });
  }
});

module.exports = router;
