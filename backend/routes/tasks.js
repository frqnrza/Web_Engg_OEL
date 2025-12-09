const express = require('express');
const router = express.Router();
const Task = require('../models/Task');
const User = require('../models/User');
const auth = require('../middleware/auth');

// Get all tasks for user
router.get('/', auth, async (req, res) => {
  try {
    const { category, completed, priority, dueDate } = req.query;
    let filter = { user: req.userId };

    if (category) filter.category = category;
    if (completed !== undefined) filter.completed = completed === 'true';
    if (priority) filter.priority = priority;
    if (dueDate === 'today') {
      const today = new Date();
      today.setHours(0, 0, 0, 0);
      const tomorrow = new Date(today);
      tomorrow.setDate(tomorrow.getDate() + 1);
      filter.dueDate = { $gte: today, $lt: tomorrow };
    }

    const tasks = await Task.find(filter).sort({ createdAt: -1 });
    res.json(tasks);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Create task
router.post('/', auth, async (req, res) => {
  try {
    const task = new Task({
      ...req.body,
      user: req.userId
    });

    await task.save();
    res.status(201).json(task);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

// Update task
router.patch('/:id', auth, async (req, res) => {
  try {
    const task = await Task.findOne({ _id: req.params.id, user: req.userId });
    if (!task) return res.status(404).json({ message: 'Task not found' });

    const wasCompleted = task.completed;
    Object.assign(task, req.body);

    // If task is being marked as completed
    if (!wasCompleted && task.completed) {
      task.completedAt = new Date();
      
      // Award XP to user
      const user = await User.findById(req.userId);
      user.xp += task.xpValue;
      user.calculateLevel();
      
      // Check for achievements
      const achievements = await checkAchievements(user, req.userId);
      
      await user.save();
      await task.save();
      
      return res.json({ task, xpGained: task.xpValue, newLevel: user.level, achievements });
    }

    await task.save();
    res.json({ task });
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

// Delete task
router.delete('/:id', auth, async (req, res) => {
  try {
    const task = await Task.findOne({ _id: req.params.id, user: req.userId });
    if (!task) return res.status(404).json({ message: 'Task not found' });

    await task.deleteOne();
    res.json({ message: 'Task deleted' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Achievement checking helper
async function checkAchievements(user, userId) {
  const newAchievements = [];
  const completedTasks = await Task.countDocuments({ user: userId, completed: true });

  const achievementChecks = [
    { name: 'First Steps', requirement: 'complete', value: 1, icon: '🎯' },
    { name: 'Getting Started', requirement: 'complete', value: 5, icon: '⭐' },
    { name: 'Task Master', requirement: 'complete', value: 25, icon: '🏆' },
    { name: 'Centurion', requirement: 'complete', value: 100, icon: '👑' },
    { name: 'Week Warrior', requirement: 'streak', value: 7, icon: '🔥' },
    { name: 'Month Champion', requirement: 'streak', value: 30, icon: '💪' }
  ];

  for (const achievement of achievementChecks) {
    const hasAchievement = user.achievements.some(a => a.name === achievement.name);
    
    if (!hasAchievement) {
      let unlocked = false;
      
      if (achievement.requirement === 'complete' && completedTasks >= achievement.value) {
        unlocked = true;
      } else if (achievement.requirement === 'streak' && user.streak >= achievement.value) {
        unlocked = true;
      }
      
      if (unlocked) {
        user.achievements.push({
          name: achievement.name,
          icon: achievement.icon,
          unlockedAt: new Date()
        });
        user.xp += 50; // Bonus XP for achievement
        newAchievements.push({ name: achievement.name, icon: achievement.icon });
      }
    }
  }

  return newAchievements;
}

module.exports = router;