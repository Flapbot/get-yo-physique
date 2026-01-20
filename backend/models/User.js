const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');

const userSchema = new mongoose.Schema({
  email: {
    type: String,
    required: true,
    unique: true,
    lowercase: true,
    trim: true
  },
  passwordHash: {
    type: String,
    required: true
  },
  name: {
    type: String,
    trim: true
  },
  age: {
    type: Number
  },
  gender: {
    type: String,
    enum: ['male', 'female', 'other']
  },
  height: {
    type: Number // in cm
  },
  currentWeight: {
    type: Number // in kg
  },
  goal: {
    type: String,
    enum: ['lose', 'gain', 'maintain']
  },
  budgetPerMonth: {
    type: Number // in currency units
  },
  dietaryPreference: {
    type: String,
    enum: ['veg', 'non-veg', 'vegan']
  },
  transformationTimeline: {
    type: Number // days for visible transformation
  },
  createdAt: {
    type: Date,
    default: Date.now
  }
});

// Hash password before saving
userSchema.pre('save', async function(next) {
  if (!this.isModified('passwordHash')) return next();
  // If passwordHash is being set directly (already hashed), skip
  // Otherwise, if it's a plain password, hash it
  if (this.passwordHash && !this.passwordHash.startsWith('$2')) {
    this.passwordHash = await bcrypt.hash(this.passwordHash, 10);
  }
  next();
});

module.exports = mongoose.model('User', userSchema);

