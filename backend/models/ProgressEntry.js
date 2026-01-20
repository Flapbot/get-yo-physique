const mongoose = require('mongoose');

const progressEntrySchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  date: {
    type: Date,
    required: true,
    default: Date.now
  },
  weight: {
    type: Number,
    required: true
  },
  didWorkout: {
    type: Boolean,
    default: false
  }
}, {
  timestamps: true
});

// Index for efficient queries
progressEntrySchema.index({ userId: 1, date: -1 });

module.exports = mongoose.model('ProgressEntry', progressEntrySchema);

