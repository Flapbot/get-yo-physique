import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { plansAPI, progressAPI } from '../services/api';

const Dashboard = ({ user }) => {
  const [workoutPlan, setWorkoutPlan] = useState(null);
  const [dietPlan, setDietPlan] = useState(null);
  const [latestProgress, setLatestProgress] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [workoutData, dietData, progressData] = await Promise.all([
          plansAPI.getWorkoutPlan(),
          plansAPI.getDietPlan(),
          progressAPI.getProgress()
        ]);
        setWorkoutPlan(workoutData.plan);
        setDietPlan(dietData.plan);
        if (progressData.entries && progressData.entries.length > 0) {
          setLatestProgress(progressData.entries[0]);
        }
      } catch (error) {
        console.error('Failed to fetch dashboard data:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  if (loading) {
    return <div className="loading">Loading...</div>;
  }

  const todayWorkout = workoutPlan && workoutPlan.length > 0 ? workoutPlan[0] : null;
  const todayDiet = dietPlan;
  const goalLabels = {
    lose: 'Lose Weight',
    gain: 'Gain Muscle',
    maintain: 'Maintain'
  };

  return (
    <div style={{ background: 'transparent', minHeight: '100vh', paddingBottom: '40px' }}>
      <div className="container">
        <div className="page-header">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'start' }}>
            <div>
              <h1>Welcome back, {user?.name || 'User'}! 👋</h1>
              <p>Here's your fitness overview for today</p>
            </div>
            <Link 
              to="/chatbot" 
              className="btn btn-primary"
              style={{ 
                display: 'inline-flex',
                alignItems: 'center',
                gap: '8px',
                textDecoration: 'none'
              }}
            >
              🤖 AI Assistant
            </Link>
          </div>
        </div>

        <div className="grid grid-3" style={{ marginBottom: '24px' }}>
          <div className="stat-card">
            <h3>Your Goal</h3>
            <div className="stat-value" style={{ fontSize: '24px' }}>
              {goalLabels[user?.goal] || 'Not Set'}
            </div>
          </div>
          {latestProgress && (
            <div className="stat-card" style={{ background: 'linear-gradient(135deg, #10b981 0%, #059669 100%)' }}>
              <h3>Current Weight</h3>
              <div className="stat-value">{latestProgress.weight} kg</div>
              <div className="stat-label">Last logged {new Date(latestProgress.date).toLocaleDateString()}</div>
            </div>
          )}
          {todayDiet && (
            <div className="stat-card" style={{ background: 'linear-gradient(135deg, #f59e0b 0%, #d97706 100%)' }}>
              <h3>Daily Calories</h3>
              <div className="stat-value">{todayDiet.totalCalories}</div>
              <div className="stat-label">{todayDiet.totalProtein}g protein</div>
            </div>
          )}
        </div>

        <div className="grid grid-2">
          <div className="card">
            <div className="card-header">
              <h2>Today's Workout 💪</h2>
            </div>
            {todayWorkout ? (
              <div>
                <h3 style={{ color: 'var(--primary)', marginBottom: '16px' }}>
                  {todayWorkout.name}
                </h3>
                <ul style={{ listStyle: 'none', padding: 0, marginBottom: '20px' }}>
                  {todayWorkout.exercises.map((exercise, idx) => (
                    <li 
                      key={idx} 
                      style={{ 
                        padding: '12px',
                        marginBottom: '8px',
                        background: 'var(--gray-50)',
                        borderRadius: 'var(--radius-sm)',
                        borderLeft: '3px solid var(--primary)'
                      }}
                    >
                      {exercise}
                    </li>
                  ))}
                </ul>
                <Link to="/workout" className="btn btn-primary" style={{ width: '100%' }}>
                  View Full Weekly Plan →
                </Link>
              </div>
            ) : (
              <div className="empty-state">
                <p>No workout plan available. Complete your profile to get started.</p>
                <Link to="/profile" className="btn btn-primary" style={{ marginTop: '16px' }}>
                  Complete Profile
                </Link>
              </div>
            )}
          </div>

          <div className="card">
            <div className="card-header">
              <h2>Today's Diet 🍽️</h2>
            </div>
            {todayDiet ? (
              <div>
                <div style={{ 
                  background: 'linear-gradient(135deg, rgba(99, 102, 241, 0.1) 0%, rgba(139, 92, 246, 0.1) 100%)',
                  padding: '16px',
                  borderRadius: 'var(--radius-sm)',
                  marginBottom: '20px'
                }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px' }}>
                    <span style={{ color: 'var(--gray-600)' }}>Total Calories</span>
                    <strong style={{ color: 'var(--primary)', fontSize: '18px' }}>
                      {todayDiet.totalCalories} kcal
                    </strong>
                  </div>
                  <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                    <span style={{ color: 'var(--gray-600)' }}>Total Protein</span>
                    <strong style={{ color: 'var(--primary)', fontSize: '18px' }}>
                      {todayDiet.totalProtein} g
                    </strong>
                  </div>
                </div>
                {todayDiet.meals.slice(0, 2).map((meal, idx) => (
                  <div 
                    key={idx} 
                    style={{ 
                      marginBottom: '16px',
                      paddingBottom: '16px',
                      borderBottom: idx < Math.min(2, todayDiet.meals.length - 1) ? '1px solid var(--gray-200)' : 'none'
                    }}
                  >
                    <h3 style={{ fontSize: '16px', marginBottom: '8px' }}>{meal.name}</h3>
                    <div style={{ display: 'flex', gap: '16px', marginBottom: '8px', fontSize: '14px' }}>
                      <span style={{ color: 'var(--gray-600)' }}>
                        <strong>{meal.calories}</strong> kcal
                      </span>
                      <span style={{ color: 'var(--gray-600)' }}>
                        <strong>{meal.protein}</strong> g protein
                      </span>
                    </div>
                    <p style={{ color: 'var(--gray-500)', fontSize: '14px' }}>{meal.items}</p>
                  </div>
                ))}
                <Link to="/diet" className="btn btn-primary" style={{ width: '100%' }}>
                  View Full Meal Plan →
                </Link>
              </div>
            ) : (
              <div className="empty-state">
                <p>No diet plan available. Complete your profile to get started.</p>
                <Link to="/profile" className="btn btn-primary" style={{ marginTop: '16px' }}>
                  Complete Profile
                </Link>
              </div>
            )}
          </div>
        </div>

        <div className="card">
          <div className="card-header">
            <h2>Latest Progress 📊</h2>
          </div>
          {latestProgress ? (
            <div>
              <div style={{ 
                display: 'grid', 
                gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
                gap: '16px',
                marginBottom: '20px'
              }}>
                <div>
                  <div style={{ color: 'var(--gray-500)', fontSize: '14px', marginBottom: '4px' }}>Weight</div>
                  <div style={{ fontSize: '24px', fontWeight: '700', color: 'var(--primary)' }}>
                    {latestProgress.weight} kg
                  </div>
                </div>
                <div>
                  <div style={{ color: 'var(--gray-500)', fontSize: '14px', marginBottom: '4px' }}>Date</div>
                  <div style={{ fontSize: '18px', fontWeight: '600' }}>
                    {new Date(latestProgress.date).toLocaleDateString()}
                  </div>
                </div>
                <div>
                  <div style={{ color: 'var(--gray-500)', fontSize: '14px', marginBottom: '4px' }}>Workout</div>
                  <span className={`badge ${latestProgress.didWorkout ? 'badge-success' : 'badge-danger'}`}>
                    {latestProgress.didWorkout ? 'Completed' : 'Not Done'}
                  </span>
                </div>
              </div>
              <Link to="/progress" className="btn btn-primary" style={{ width: '100%' }}>
                View All Progress →
              </Link>
            </div>
          ) : (
            <div className="empty-state">
              <p>No progress logged yet. Start tracking your fitness journey!</p>
              <Link to="/progress" className="btn btn-primary" style={{ marginTop: '16px' }}>
                Log Your First Entry →
              </Link>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Dashboard;

