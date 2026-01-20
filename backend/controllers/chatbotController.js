const User = require('../models/User');

// Knowledge base for fitness questions
const fitnessKnowledge = {
  workouts: {
    keywords: ['workout', 'exercise', 'training', 'gym', 'cardio', 'strength', 'muscle'],
    responses: [
      "For weight loss, focus on cardio and HIIT workouts 4-5 times per week. Include strength training 2-3 times to maintain muscle mass.",
      "For muscle gain, prioritize strength training 4-5 times per week with progressive overload. Rest days are crucial for recovery.",
      "A balanced routine includes 3-4 days of strength training and 2-3 days of cardio per week."
    ]
  },
  nutrition: {
    keywords: ['diet', 'food', 'nutrition', 'calories', 'protein', 'meal', 'eating'],
    responses: [
      "A balanced diet should include lean proteins, complex carbs, healthy fats, and plenty of vegetables. Aim for 0.8-1g protein per kg body weight.",
      "For weight loss, create a calorie deficit of 500-750 calories per day. Focus on whole foods and avoid processed items.",
      "For muscle gain, eat in a slight calorie surplus (200-500 calories) with 1.6-2.2g protein per kg body weight."
    ]
  },
  weight: {
    keywords: ['weight', 'lose weight', 'gain weight', 'fat', 'obese', 'thin'],
    responses: [
      "Safe weight loss is 0.5-1kg per week. Combine calorie deficit with regular exercise for best results.",
      "Weight gain should be gradual - aim for 0.25-0.5kg per week with strength training and proper nutrition.",
      "Focus on body composition (muscle vs fat) rather than just the number on the scale."
    ]
  },
  general: {
    keywords: ['hello', 'hi', 'hey', 'help', 'what can you do'],
    responses: [
      "Hi! I'm your fitness AI assistant. I can help you with workout plans, nutrition advice, and create personalized fitness plans based on your budget and preferences!",
      "I can answer fitness questions, help set up your personalized plan, and guide you on your fitness journey. What would you like to know?",
      "Ask me anything about fitness, nutrition, workouts, or let's set up your personalized plan!"
    ]
  }
};

// Extract information from natural language
const extractBudget = (message) => {
  const numbers = message.match(/[\d,]+/g);
  if (numbers) {
    const budget = parseFloat(numbers[0].replace(/,/g, ''));
    if (budget > 0 && budget < 1000000) return budget;
  }
  return null;
};

const extractDietPreference = (message) => {
  const lower = message.toLowerCase();
  if (lower.includes('veg') && !lower.includes('non')) {
    return lower.includes('vegan') ? 'vegan' : 'veg';
  }
  if (lower.includes('non-veg') || lower.includes('non veg') || lower.includes('meat') || lower.includes('chicken')) {
    return 'non-veg';
  }
  if (lower.includes('vegan')) {
    return 'vegan';
  }
  return null;
};

const extractTimeline = (message) => {
  const numbers = message.match(/\d+/g);
  if (numbers) {
    const timeline = parseInt(numbers[0]);
    if (timeline >= 7 && timeline <= 365) return timeline;
  }
  return null;
};

// Get response for general questions
const getGeneralResponse = (message, user) => {
  const lower = message.toLowerCase();
  
  // Check for greetings
  if (lower.match(/^(hi|hello|hey|greetings)/)) {
    return "Hello! 👋 I'm your fitness AI assistant. I can help you with:\n\n" +
           "• Fitness and nutrition questions\n" +
           "• Creating personalized workout and diet plans\n" +
           "• Setting up your plan based on budget and preferences\n\n" +
           "What would you like to know?";
  }
  
  // Check for help requests
  if (lower.includes('help') || lower.includes('what can you')) {
    return "I can help you with:\n\n" +
           "✅ Answer fitness and nutrition questions\n" +
           "✅ Create personalized workout plans\n" +
           "✅ Design diet plans based on your preferences\n" +
           "✅ Set up plans based on your budget\n" +
           "✅ Provide transformation timelines\n\n" +
           "You can ask me anything about fitness, or type 'setup' to create your personalized plan!";
  }
  
  // Check knowledge base
  for (const [category, data] of Object.entries(fitnessKnowledge)) {
    if (data.keywords.some(keyword => lower.includes(keyword))) {
      const response = data.responses[Math.floor(Math.random() * data.responses.length)];
      return response;
    }
  }
  
  // Default intelligent response
  if (lower.includes('plan') || lower.includes('setup') || lower.includes('create')) {
    return "Great! Let's set up your personalized plan. I'll need:\n\n" +
           "1. Your monthly budget for fitness and nutrition\n" +
           "2. Your dietary preference (Vegetarian/Non-vegetarian/Vegan)\n" +
           "3. Your transformation timeline (days to see results)\n\n" +
           "What's your monthly budget?";
  }
  
  // Generic helpful response
  return "I'm here to help with your fitness journey! I can answer questions about:\n\n" +
         "• Workouts and exercises\n" +
         "• Nutrition and diet plans\n" +
         "• Weight management\n" +
         "• Creating personalized plans\n\n" +
         "What specific question do you have? Or type 'setup' to create your personalized plan!";
};

const handleChatbotMessage = async (req, res) => {
  try {
    const { message, step } = req.body;
    const userId = req.user._id;
    
    if (!message || typeof message !== 'string') {
      return res.status(400).json({ error: 'Invalid message' });
    }
    
    let currentStep = step || 'welcome';
    let user = await User.findById(userId);
    
    if (!user) {
      return res.status(404).json({ error: 'User not found' });
    }
    
    const messageLower = message.toLowerCase().trim();
    
    // Handle restart commands
    if (messageLower === 'start' || messageLower === 'restart' || messageLower === 'reset' || messageLower === 'begin') {
      return res.json({
        response: "Hi! I'm your fitness AI assistant. Let me help you create a personalized plan! 🎯\n\nFirst, what's your monthly budget for fitness and nutrition? (e.g., 5000, 10000)",
        nextStep: 'budget',
        field: 'budgetPerMonth'
      });
    }
    
    // Handle setup command
    if (messageLower === 'setup' || messageLower === 'create plan' || messageLower === 'new plan') {
      return res.json({
        response: "Great! Let's set up your personalized plan. I'll need:\n\n1. Your monthly budget for fitness and nutrition\n2. Your dietary preference (Vegetarian/Non-vegetarian/Vegan)\n3. Your transformation timeline (days to see results)\n\nWhat's your monthly budget?",
        nextStep: 'budget',
        field: 'budgetPerMonth'
      });
    }
    
    // Handle structured flow
    if (currentStep === 'welcome' || currentStep === 'budget') {
      // Try to extract budget from message
      const budget = extractBudget(message);
      
      if (budget) {
        user.budgetPerMonth = budget;
        await user.save();
        
        return res.json({
          response: `Great! Budget of ₹${budget}/month saved. Now, what's your dietary preference?\n\n1. Vegetarian (veg)\n2. Non-vegetarian (non-veg)\n3. Vegan\n\nPlease type the number or name:`,
          nextStep: 'diet',
          field: 'dietaryPreference'
        });
      }
      
      // If in budget step and no budget found, ask again
      if (currentStep === 'budget') {
        return res.json({
          response: "I need a valid budget amount. Please enter a number (e.g., 5000, 10000):",
          nextStep: 'budget',
          field: 'budgetPerMonth'
        });
      }
      
      // If welcome, provide general response or start flow
      return res.json({
        response: getGeneralResponse(message, user),
        nextStep: currentStep,
        field: null
      });
    }
    
    if (currentStep === 'diet') {
      const dietPreference = extractDietPreference(message) || 
                           (messageLower.match(/^[123]$/) ? 
                            (messageLower === '1' ? 'veg' : messageLower === '2' ? 'non-veg' : 'vegan') : null);
      
      if (dietPreference) {
        user.dietaryPreference = dietPreference;
        await user.save();
        
        const dietLabels = {
          'veg': 'Vegetarian',
          'non-veg': 'Non-Vegetarian',
          'vegan': 'Vegan'
        };
        
        return res.json({
          response: `Perfect! ${dietLabels[dietPreference]} preference saved. How many days are you targeting to see visible transformation? (e.g., 30, 60, 90 days)`,
          nextStep: 'timeline',
          field: 'transformationTimeline'
        });
      }
      
      return res.json({
        response: "Please choose a valid option:\n\n1. Vegetarian (veg)\n2. Non-vegetarian (non-veg)\n3. Vegan\n\nType the number or name:",
        nextStep: 'diet',
        field: 'dietaryPreference'
      });
    }
    
    if (currentStep === 'timeline') {
      const timeline = extractTimeline(message);
      
      if (timeline) {
        user.transformationTimeline = timeline;
        await user.save();
        
        const dietLabels = {
          'veg': 'Vegetarian',
          'non-veg': 'Non-Vegetarian',
          'vegan': 'Vegan'
        };
        
        const completeMessage = `Excellent! I've created your personalized plan based on:\n\n` +
          `💰 Budget: ₹${user.budgetPerMonth || 'Not set'}/month\n` +
          `🍽️ Diet: ${dietLabels[user.dietaryPreference] || 'Not set'}\n` +
          `⏱️ Timeline: ${timeline} days\n\n` +
          `Your plan has been saved! Check your Dashboard, Workout, and Diet pages to see your customized plan.\n\n` +
          `You can always chat with me again to update your preferences or ask fitness questions!`;
        
        return res.json({
          response: completeMessage,
          nextStep: 'complete',
          field: null,
          completed: true
        });
      }
      
      return res.json({
        response: "Please enter a valid number of days (minimum 7 days, e.g., 30, 60, 90):",
        nextStep: 'timeline',
        field: 'transformationTimeline'
      });
    }
    
    if (currentStep === 'complete') {
      // Even after completion, allow general questions
      return res.json({
        response: getGeneralResponse(message, user) + "\n\n💡 Tip: Type 'setup' to update your plan preferences!",
        nextStep: 'complete',
        field: null
      });
    }
    
    // Default: Handle as general question
    return res.json({
      response: getGeneralResponse(message, user),
      nextStep: currentStep,
      field: null
    });
    
  } catch (error) {
    console.error('Chatbot error:', error);
    res.status(500).json({ 
      error: 'Sorry, I encountered an error. Please try again.',
      details: process.env.NODE_ENV === 'development' ? error.message : undefined
    });
  }
};

const getChatbotStatus = async (req, res) => {
  try {
    const user = await User.findById(req.user._id);
    if (!user) {
      return res.status(404).json({ error: 'User not found' });
    }
    
    const hasCompletedSetup = !!(user.budgetPerMonth && user.dietaryPreference && user.transformationTimeline);
    
    res.json({
      hasCompletedSetup,
      budget: user.budgetPerMonth,
      dietaryPreference: user.dietaryPreference,
      transformationTimeline: user.transformationTimeline
    });
  } catch (error) {
    console.error('Chatbot status error:', error);
    res.status(500).json({ error: error.message });
  }
};

module.exports = {
  handleChatbotMessage,
  getChatbotStatus
};
