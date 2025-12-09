const express = require('express');
const router = express.Router();
const Task = require('../models/Task');
const User = require('../models/User');
const auth = require('../middleware/auth');

// Get user stats
router.get('/', auth, async (req, res) => {
  try {
    const user = await User.findById(req.userId);
    const total = await Task.countDocuments({ user: req.userId });
    const completed = await Task.countDocuments({ user: req.userId, completed: true });
    const today = await Task.countDocuments({
      user: req.userId,
      completed: true,
      completedAt: {
        $gte: new Date(new Date().setHours(0, 0, 0, 0))
      }
    });

    const categoryStats = await Task.aggregate([
      { $match: { user: req.userId } },
      { $group: { _id: '$category', count: { $sum: 1 } } }
    ]);

    res.json({
      total,
      completed,
      today,
      level: user.level,
      xp: user.xp,
      xpToNextLevel: (user.level * 100) - user.xp,
      streak: user.streak,
      achievements: user.achievements,
      categoryStats
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Get leaderboard
router.get('/leaderboard', auth, async (req, res) => {
  try {
    const users = await User.find()
      .select('username avatar level xp')
      .sort({ xp: -1 })
      .limit(10);

    res.json(users);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

module.exports = router;