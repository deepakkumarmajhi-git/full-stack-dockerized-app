const express = require('express');
const router = express.Router();
const Result = require('../models/Result');

// ✅ Add Result
router.post('/', async (req, res) => {
  try {
    const result = new Result(req.body);
    await result.save();
    res.status(201).json(result);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Error saving result' });
  }
});

// ✅ Get All Results
router.get('/', async (req, res) => {
  try {
    const results = await Result.find().sort({ position: 1 });
    res.json(results);
  } catch (err) {
    res.status(500).json({ message: 'Error fetching results' });
  }
});

// ✅ Delete Result
router.delete('/:id', async (req, res) => {
  try {
    await Result.findByIdAndDelete(req.params.id);
    res.json({ message: 'Result deleted successfully' });
  } catch (err) {
    res.status(500).json({ message: 'Error deleting result' });
  }
});

module.exports = router;
