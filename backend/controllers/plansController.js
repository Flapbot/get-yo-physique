// Simple static workout and diet plans based on user goal

const getWorkoutPlan = async (req, res) => {
  try {
    const goal = req.user.goal || 'maintain';
    
    // Simple weekly workout plan
    const plans = {
      lose: [
        { day: 1, name: 'Cardio & Core', exercises: ['30 min Cardio', 'Planks 3x30s', 'Crunches 3x15', 'Leg Raises 3x12'] },
        { day: 2, name: 'Full Body Strength', exercises: ['Squats 3x12', 'Push-ups 3x10', 'Rows 3x10', 'Lunges 3x10 each'] },
        { day: 3, name: 'Rest Day', exercises: ['Light stretching or walk'] },
        { day: 4, name: 'HIIT Cardio', exercises: ['20 min HIIT', 'Burpees 3x10', 'Jump Squats 3x12', 'Mountain Climbers 3x20'] },
        { day: 5, name: 'Upper Body', exercises: ['Push-ups 3x12', 'Dumbbell Press 3x10', 'Rows 3x12', 'Shoulder Press 3x10'] },
        { day: 6, name: 'Lower Body', exercises: ['Squats 4x12', 'Lunges 3x12 each', 'Deadlifts 3x10', 'Calf Raises 3x15'] },
        { day: 7, name: 'Active Recovery', exercises: ['30 min walk', 'Yoga or stretching'] }
      ],
      gain: [
        { day: 1, name: 'Push Day', exercises: ['Bench Press 4x8', 'Shoulder Press 3x10', 'Tricep Dips 3x10', 'Push-ups 3x12'] },
        { day: 2, name: 'Pull Day', exercises: ['Pull-ups 3x8', 'Rows 4x10', 'Bicep Curls 3x12', 'Lat Pulldowns 3x10'] },
        { day: 3, name: 'Leg Day', exercises: ['Squats 4x10', 'Deadlifts 4x8', 'Lunges 3x10 each', 'Leg Press 3x12'] },
        { day: 4, name: 'Rest Day', exercises: ['Light stretching'] },
        { day: 5, name: 'Push Day', exercises: ['Incline Press 4x8', 'Overhead Press 3x10', 'Tricep Extensions 3x12', 'Chest Flyes 3x10'] },
        { day: 6, name: 'Pull Day', exercises: ['Deadlifts 4x8', 'Pull-ups 3x8', 'Rows 3x10', 'Hammer Curls 3x12'] },
        { day: 7, name: 'Rest Day', exercises: ['Active recovery walk'] }
      ],
      maintain: [
        { day: 1, name: 'Full Body', exercises: ['Squats 3x12', 'Push-ups 3x12', 'Rows 3x12', 'Planks 3x30s'] },
        { day: 2, name: 'Cardio', exercises: ['30 min moderate cardio', 'Stretching'] },
        { day: 3, name: 'Upper Body', exercises: ['Push-ups 3x12', 'Rows 3x12', 'Shoulder Press 3x10', 'Planks 2x30s'] },
        { day: 4, name: 'Rest Day', exercises: ['Light walk or yoga'] },
        { day: 5, name: 'Lower Body', exercises: ['Squats 3x15', 'Lunges 3x12 each', 'Calf Raises 3x15', 'Leg Raises 3x12'] },
        { day: 6, name: 'Cardio & Core', exercises: ['25 min cardio', 'Crunches 3x15', 'Planks 3x30s'] },
        { day: 7, name: 'Rest Day', exercises: ['Stretching'] }
      ]
    };

    res.json({ plan: plans[goal] || plans.maintain });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

const getDietPlan = async (req, res) => {
  try {
    const goal = req.user.goal || 'maintain';
    const gender = req.user.gender || 'male';
    const dietaryPreference = req.user.dietaryPreference || 'non-veg';
    const budget = req.user.budgetPerMonth || 10000;
    
    // Generate meal plans based on dietary preference
    const generateMeals = (pref, goalType, genderType) => {
      const isVeg = pref === 'veg' || pref === 'vegan';
      const isVegan = pref === 'vegan';
      
      if (goalType === 'lose') {
        if (genderType === 'female') {
          return {
            totalCalories: 1500,
            totalProtein: 110,
            meals: isVeg ? [
              { name: 'Breakfast', calories: 350, protein: 20, items: isVegan ? 'Oatmeal with fruits, almond milk, chia seeds' : 'Greek yogurt with berries, 1 boiled egg, green tea' },
              { name: 'Lunch', calories: 400, protein: 30, items: isVegan ? 'Lentil curry, brown rice, mixed vegetables' : 'Paneer tikka, roti, salad' },
              { name: 'Dinner', calories: 400, protein: 35, items: isVegan ? 'Chickpea curry, quinoa, steamed vegetables' : 'Dal, brown rice, vegetables' },
              { name: 'Snack', calories: 350, protein: 25, items: isVegan ? 'Apple with peanut butter, green tea' : 'Roasted chickpeas, fruit' }
            ] : [
              { name: 'Breakfast', calories: 350, protein: 20, items: 'Greek yogurt with berries, 1 egg, green tea' },
              { name: 'Lunch', calories: 400, protein: 30, items: 'Grilled chicken salad with vegetables' },
              { name: 'Dinner', calories: 400, protein: 35, items: 'Baked fish, brown rice, vegetables' },
              { name: 'Snack', calories: 350, protein: 25, items: 'Apple with almond butter, green tea' }
            ]
          };
        } else {
          return {
            totalCalories: 1800,
            totalProtein: 140,
            meals: isVeg ? [
              { name: 'Breakfast', calories: 400, protein: 25, items: isVegan ? 'Oatmeal with berries, nuts, almond milk' : 'Oatmeal with berries, 2 boiled eggs, green tea' },
              { name: 'Lunch', calories: 500, protein: 40, items: isVegan ? 'Lentil curry, brown rice, vegetables, salad' : 'Paneer curry, roti, vegetables, salad' },
              { name: 'Dinner', calories: 500, protein: 45, items: isVegan ? 'Chickpea curry, quinoa, steamed broccoli' : 'Dal, brown rice, vegetables' },
              { name: 'Snack', calories: 400, protein: 30, items: isVegan ? 'Greek yogurt alternative with nuts, apple' : 'Greek yogurt with nuts, apple' }
            ] : [
              { name: 'Breakfast', calories: 400, protein: 25, items: 'Oatmeal with berries, 2 eggs, green tea' },
              { name: 'Lunch', calories: 500, protein: 40, items: 'Grilled chicken salad with vegetables, olive oil dressing' },
              { name: 'Dinner', calories: 500, protein: 45, items: 'Baked salmon, quinoa, steamed broccoli' },
              { name: 'Snack', calories: 400, protein: 30, items: 'Greek yogurt with nuts, apple' }
            ]
          };
        }
      } else if (goalType === 'gain') {
        if (genderType === 'female') {
          return {
            totalCalories: 2400,
            totalProtein: 140,
            meals: isVeg ? [
              { name: 'Breakfast', calories: 600, protein: 35, items: isVegan ? 'Tofu scramble, whole grain toast, avocado' : '3 eggs, whole grain toast, avocado' },
              { name: 'Lunch', calories: 650, protein: 40, items: isVegan ? 'Lentil curry, rice, vegetables, ghee' : 'Paneer curry, rice, vegetables' },
              { name: 'Dinner', calories: 650, protein: 40, items: isVegan ? 'Chickpea curry, sweet potato, vegetables' : 'Dal, sweet potato, vegetables' },
              { name: 'Snack', calories: 500, protein: 25, items: isVegan ? 'Protein shake (plant-based), nuts, fruit' : 'Protein shake, nuts, fruit' }
            ] : [
              { name: 'Breakfast', calories: 600, protein: 35, items: '3 eggs, whole grain toast, avocado' },
              { name: 'Lunch', calories: 650, protein: 40, items: 'Chicken breast, rice, vegetables' },
              { name: 'Dinner', calories: 650, protein: 40, items: 'Fish or lean meat, sweet potato, vegetables' },
              { name: 'Snack', calories: 500, protein: 25, items: 'Protein shake, nuts, fruit' }
            ]
          };
        } else {
          return {
            totalCalories: 3000,
            totalProtein: 180,
            meals: isVeg ? [
              { name: 'Breakfast', calories: 700, protein: 40, items: isVegan ? 'Tofu scramble, whole grain toast, avocado, banana' : '4 eggs, whole grain toast, avocado, banana' },
              { name: 'Lunch', calories: 800, protein: 50, items: isVegan ? 'Lentil curry, rice, vegetables, olive oil' : 'Paneer curry, rice, vegetables, ghee' },
              { name: 'Dinner', calories: 800, protein: 50, items: isVegan ? 'Chickpea curry, sweet potato, vegetables' : 'Dal, sweet potato, vegetables' },
              { name: 'Snack', calories: 700, protein: 40, items: isVegan ? 'Protein shake (plant-based), nuts, Greek yogurt alternative' : 'Protein shake, nuts, Greek yogurt' }
            ] : [
              { name: 'Breakfast', calories: 700, protein: 40, items: '4 eggs, whole grain toast, avocado, banana' },
              { name: 'Lunch', calories: 800, protein: 50, items: 'Chicken breast, rice, vegetables, olive oil' },
              { name: 'Dinner', calories: 800, protein: 50, items: 'Steak or salmon, sweet potato, vegetables' },
              { name: 'Snack', calories: 700, protein: 40, items: 'Protein shake, nuts, Greek yogurt' }
            ]
          };
        }
      } else {
        // maintain
        if (genderType === 'female') {
          return {
            totalCalories: 2000,
            totalProtein: 120,
            meals: isVeg ? [
              { name: 'Breakfast', calories: 500, protein: 25, items: isVegan ? 'Oatmeal with fruits, nuts, plant milk' : 'Greek yogurt, berries, 1 egg, toast' },
              { name: 'Lunch', calories: 550, protein: 35, items: isVegan ? 'Lentil curry, whole grain bread, salad' : 'Paneer salad, whole grain bread' },
              { name: 'Dinner', calories: 550, protein: 35, items: isVegan ? 'Chickpea curry, brown rice, vegetables' : 'Dal, brown rice, vegetables' },
              { name: 'Snack', calories: 400, protein: 25, items: isVegan ? 'Nuts, fruit, tea' : 'Nuts, fruit, tea' }
            ] : [
              { name: 'Breakfast', calories: 500, protein: 25, items: 'Greek yogurt, berries, 1 egg, toast' },
              { name: 'Lunch', calories: 550, protein: 35, items: 'Chicken salad, whole grain bread' },
              { name: 'Dinner', calories: 550, protein: 35, items: 'Fish, brown rice, vegetables' },
              { name: 'Snack', calories: 400, protein: 25, items: 'Nuts, fruit, tea' }
            ]
          };
        } else {
          return {
            totalCalories: 2400,
            totalProtein: 150,
            meals: isVeg ? [
              { name: 'Breakfast', calories: 600, protein: 30, items: isVegan ? 'Oatmeal, fruits, nuts, plant milk, coffee' : 'Oatmeal, 2 eggs, fruit, coffee' },
              { name: 'Lunch', calories: 650, protein: 45, items: isVegan ? 'Lentil curry, rice, vegetables, salad' : 'Paneer curry, rice, vegetables, salad' },
              { name: 'Dinner', calories: 650, protein: 45, items: isVegan ? 'Chickpea curry, quinoa, vegetables' : 'Dal, quinoa, vegetables' },
              { name: 'Snack', calories: 500, protein: 30, items: isVegan ? 'Greek yogurt alternative, nuts, fruit' : 'Greek yogurt, nuts, fruit' }
            ] : [
              { name: 'Breakfast', calories: 600, protein: 30, items: 'Oatmeal, 2 eggs, fruit, coffee' },
              { name: 'Lunch', calories: 650, protein: 45, items: 'Grilled chicken, rice, vegetables, salad' },
              { name: 'Dinner', calories: 650, protein: 45, items: 'Fish or lean meat, quinoa, vegetables' },
              { name: 'Snack', calories: 500, protein: 30, items: 'Greek yogurt, nuts, fruit' }
            ]
          };
        }
      }
    };
    
    // Simple daily meal plans with approximate calories and protein
    const plans = {
      lose: {
        male: {
          totalCalories: 1800,
          totalProtein: 140,
          meals: [
            { name: 'Breakfast', calories: 400, protein: 25, items: 'Oatmeal with berries, 2 eggs, green tea' },
            { name: 'Lunch', calories: 500, protein: 40, items: 'Grilled chicken salad with vegetables, olive oil dressing' },
            { name: 'Dinner', calories: 500, protein: 45, items: 'Baked salmon, quinoa, steamed broccoli' },
            { name: 'Snack', calories: 400, protein: 30, items: 'Greek yogurt with nuts, apple' }
          ]
        },
        female: {
          totalCalories: 1500,
          totalProtein: 110,
          meals: [
            { name: 'Breakfast', calories: 350, protein: 20, items: 'Greek yogurt with berries, 1 egg, green tea' },
            { name: 'Lunch', calories: 400, protein: 30, items: 'Grilled chicken salad with vegetables' },
            { name: 'Dinner', calories: 400, protein: 35, items: 'Baked fish, brown rice, vegetables' },
            { name: 'Snack', calories: 350, protein: 25, items: 'Apple with almond butter, green tea' }
          ]
        }
      },
      gain: {
        male: {
          totalCalories: 3000,
          totalProtein: 180,
          meals: [
            { name: 'Breakfast', calories: 700, protein: 40, items: '4 eggs, whole grain toast, avocado, banana' },
            { name: 'Lunch', calories: 800, protein: 50, items: 'Chicken breast, rice, vegetables, olive oil' },
            { name: 'Dinner', calories: 800, protein: 50, items: 'Steak or salmon, sweet potato, vegetables' },
            { name: 'Snack', calories: 700, protein: 40, items: 'Protein shake, nuts, Greek yogurt' }
          ]
        },
        female: {
          totalCalories: 2400,
          totalProtein: 140,
          meals: [
            { name: 'Breakfast', calories: 600, protein: 35, items: '3 eggs, whole grain toast, avocado' },
            { name: 'Lunch', calories: 650, protein: 40, items: 'Chicken breast, rice, vegetables' },
            { name: 'Dinner', calories: 650, protein: 40, items: 'Fish or lean meat, sweet potato, vegetables' },
            { name: 'Snack', calories: 500, protein: 25, items: 'Protein shake, nuts, fruit' }
          ]
        }
      },
      maintain: {
        male: {
          totalCalories: 2400,
          totalProtein: 150,
          meals: [
            { name: 'Breakfast', calories: 600, protein: 30, items: 'Oatmeal, 2 eggs, fruit, coffee' },
            { name: 'Lunch', calories: 650, protein: 45, items: 'Grilled chicken, rice, vegetables, salad' },
            { name: 'Dinner', calories: 650, protein: 45, items: 'Fish or lean meat, quinoa, vegetables' },
            { name: 'Snack', calories: 500, protein: 30, items: 'Greek yogurt, nuts, fruit' }
          ]
        },
        female: {
          totalCalories: 2000,
          totalProtein: 120,
          meals: [
            { name: 'Breakfast', calories: 500, protein: 25, items: 'Greek yogurt, berries, 1 egg, toast' },
            { name: 'Lunch', calories: 550, protein: 35, items: 'Chicken salad, whole grain bread' },
            { name: 'Dinner', calories: 550, protein: 35, items: 'Fish, brown rice, vegetables' },
            { name: 'Snack', calories: 400, protein: 25, items: 'Nuts, fruit, tea' }
          ]
        }
      }
    };

    // Use dietary preference to generate custom plan
    const plan = generateMeals(dietaryPreference, goal, gender);
    
    // Add budget-based recommendations
    const budgetRecommendations = [];
    if (budget < 5000) {
      budgetRecommendations.push('💡 Budget-friendly tip: Focus on home-cooked meals and bulk buying');
    } else if (budget >= 5000 && budget < 15000) {
      budgetRecommendations.push('💡 You can include some premium protein sources and supplements');
    } else {
      budgetRecommendations.push('💡 Premium plan: You can include organic foods, supplements, and meal prep services');
    }
    
    plan.budgetRecommendations = budgetRecommendations;
    plan.dietaryPreference = dietaryPreference;
    plan.budget = budget;

    res.json({ plan });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

module.exports = {
  getWorkoutPlan,
  getDietPlan
};

