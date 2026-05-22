const mongoose = require('mongoose');

const DeadlineSchema = new mongoose.Schema({
  title: {
    type: String, required: true, trim: true
  },
  description: {
    type: String, default: ''
  },
  dueDate: {
    type: Date, required: true
  },
  priority: {
    type: String,
    enum: ['low', 'medium', 'high', 'critical'],
    default: 'medium'
  },
  status: {
    type: String,
    enum: ['pending', 'in-progress', 'completed', 'overdue'],
    default: 'pending'
  },
  category: {
    type: String, default: 'General'
  },
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User', required: true
  }
}, { timestamps: true });

// Virtual: số ngày còn lại
DeadlineSchema.virtual('daysLeft').get(function () {
  const diff = this.dueDate - new Date();
  return Math.ceil(diff / (1000 * 60 * 60 * 24));
});

module.exports = mongoose.model('Deadline', DeadlineSchema);