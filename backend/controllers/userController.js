const User = require('../models/User');

const getProfile = async (req, res) => {
  try {
    const userObj = req.user.toObject();
    delete userObj.passwordHash;
    res.json({ user: userObj });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

const updateProfile = async (req, res) => {
  try {
    const { name, age, gender, height, currentWeight, goal, budgetPerMonth, dietaryPreference, transformationTimeline } = req.body;
    
    const user = await User.findById(req.user._id);
    
    if (name !== undefined) user.name = name;
    if (age !== undefined) user.age = age;
    if (gender !== undefined) user.gender = gender;
    if (height !== undefined) user.height = height;
    if (currentWeight !== undefined) user.currentWeight = currentWeight;
    if (goal !== undefined) user.goal = goal;
    if (budgetPerMonth !== undefined) user.budgetPerMonth = budgetPerMonth;
    if (dietaryPreference !== undefined) user.dietaryPreference = dietaryPreference;
    if (transformationTimeline !== undefined) user.transformationTimeline = transformationTimeline;

    await user.save();

    const userObj = user.toObject();
    delete userObj.passwordHash;

    res.json({ user: userObj });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

module.exports = {
  getProfile,
  updateProfile
};

