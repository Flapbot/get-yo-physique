import React, { useState, useEffect } from 'react';
import { plansAPI } from '../services/api';

const Workout = ({ user }) => {
  const [plan, setPlan] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchPlan = async () => {
      try {
        const data = await plansAPI.getWorkoutPlan();
        setPlan(data.plan);
      } catch (err) {
        setError(err.message || 'Failed to load workout plan');
      } finally {
        setLoading(false);
      }
    };

    fetchPlan();
  }, []);

  if (loading) {
    return <div className="loading">Loading...</div>;
  }

  if (error) {
    return (
      <div style={{ background: 'transparent', minHeight: '100vh', paddingTop: '40px' }}>
        <div className="container">
          <div className="error">{error}</div>
        </div>
      </div>
    );
  }

  const goalLabels = {
    lose: 'Lose Weight',
    gain: 'Gain Muscle',
    maintain: 'Maintain'
  };

  return (
    <div style={{ background: 'transparent', minHeight: '100vh', paddingBottom: '40px' }}>
      <div className="container">
        <div className="page-header">
          <h1>Weekly Workout Plan 💪</h1>
          <p>Your personalized workout plan based on your goal: <strong>{goalLabels[user?.goal] || 'Maintain'}</strong></p>
        </div>

        <div className="grid grid-2">
          {plan && plan.map((day, idx) => (
            <div key={idx} className="card">
              <div style={{ 
                display: 'flex', 
                alignItems: 'center', 
                gap: '12px',
                marginBottom: '20px',
                paddingBottom: '16px',
                borderBottom: '2px solid var(--gray-100)'
              }}>
                <div style={{
                  width: '48px',
                  height: '48px',
                  borderRadius: '50%',
                  background: 'linear-gradient(135deg, var(--primary) 0%, var(--secondary) 100%)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  color: 'var(--white)',
                  fontWeight: '700',
                  fontSize: '18px'
                }}>
                  {day.day}
                </div>
                <div>
                  <h2 style={{ margin: 0, fontSize: '20px' }}>{day.name}</h2>
                </div>
              </div>
              <ul style={{ listStyle: 'none', padding: 0, margin: 0 }}>
                {day.exercises.map((exercise, exerciseIdx) => (
                  <li 
                    key={exerciseIdx} 
                    style={{ 
                      padding: '14px 16px',
                      marginBottom: '10px',
                      background: 'var(--gray-50)',
                      borderRadius: 'var(--radius-sm)',
                      borderLeft: '4px solid var(--primary)',
                      fontSize: '15px',
                      transition: 'all 0.2s ease'
                    }}
                  >
                    {exercise}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Workout;

