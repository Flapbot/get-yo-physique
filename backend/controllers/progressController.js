const ProgressEntry = require('../models/ProgressEntry');

const getProgress = async (req, res) => {
  try {
    const entries = await ProgressEntry.find({ userId: req.user._id })
      .sort({ date: -1 })
      .limit(100);
    
    res.json({ entries });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

const createProgress = async (req, res) => {
  try {
    const { date, weight, didWorkout } = req.body;

    if (!weight) {
      return res.status(400).json({ error: 'Weight is required' });
    }

    const entry = new ProgressEntry({
      userId: req.user._id,
      date: date ? new Date(date) : new Date(),
      weight,
      didWorkout: didWorkout || false
    });

    await entry.save();

    // Update user's current weight
    const User = require('../models/User');
    await User.findByIdAndUpdate(req.user._id, {
      currentWeight: weight
    });

    res.status(201).json({ entry });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

module.exports = {
  getProgress,
  createProgress
};

