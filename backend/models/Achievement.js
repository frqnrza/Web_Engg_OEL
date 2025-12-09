const mongoose = require('mongoose');

const achievementSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
    unique: true
  },
  description: String,
  icon: String,
  requirement: {
    type: String,
    required: true
  },
  requiredValue: Number,
  xpReward: {
    type: Number,
    default: 50
  }
});

module.exports = mongoose.model('Achievement', achievementSchema);