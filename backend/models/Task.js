const mongoose = require('mongoose');

const taskSchema = new mongoose.Schema({
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  title: {
    type: String,
    required: true,
    trim: true
  },
  description: {
    type: String,
    trim: true
  },
  completed: {
    type: Boolean,
    default: false
  },
  priority: {
    type: String,
    enum: ['low', 'medium', 'high', 'urgent'],
    default: 'medium'
  },
  category: {
    type: String,
    enum: ['work', 'personal', 'shopping', 'fitness', 'learning', 'other'],
    default: 'other'
  },
  dueDate: {
    type: Date
  },
  completedAt: {
    type: Date
  },
  xpValue: {
    type: Number,
    default: 10
  },
  tags: [String],
  createdAt: {
    type: Date,
    default: Date.now
  }
});

// Set XP based on priority
taskSchema.pre('save', function() {
  const xpMap = {
    low: 10,
    medium: 20,
    high: 30,
    urgent: 50
  };
  this.xpValue = xpMap[this.priority] || 10;
});

module.exports = mongoose.model('Task', taskSchema);