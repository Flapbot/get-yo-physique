import React, { useState, useEffect } from 'react';
import { plansAPI } from '../services/api';

const Diet = ({ user }) => {
  const [plan, setPlan] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchPlan = async () => {
      try {
        const data = await plansAPI.getDietPlan();
        setPlan(data.plan);
      } catch (err) {
        setError(err.message || 'Failed to load diet plan');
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
      <div className="container" style={{ maxWidth: '800px' }}>
        <div className="page-header">
          <h1>Daily Diet Plan 🍽️</h1>
          <p>
            Your personalized meal plan based on your goal: <strong>{goalLabels[user?.goal] || 'Maintain'}</strong>
            {plan?.dietaryPreference && (
              <> • Diet: <strong style={{ textTransform: 'capitalize' }}>{plan.dietaryPreference}</strong></>
            )}
            {plan?.budget && (
              <> • Budget: <strong>₹{plan.budget}/month</strong></>
            )}
          </p>
        </div>

        {plan && (
          <div className="card">
            <div style={{ 
              background: 'linear-gradient(135deg, rgba(99, 102, 241, 0.1) 0%, rgba(139, 92, 246, 0.1) 100%)',
              padding: '24px',
              borderRadius: 'var(--radius)',
              marginBottom: '32px',
              border: '2px solid rgba(99, 102, 241, 0.2)'
            }}>
              <h2 style={{ marginBottom: '16px', color: 'var(--gray-900)' }}>Daily Summary</h2>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '20px' }}>
                <div>
                  <div style={{ color: 'var(--gray-600)', fontSize: '14px', marginBottom: '4px' }}>Total Calories</div>
                  <div style={{ fontSize: '32px', fontWeight: '700', color: 'var(--primary)' }}>
                    {plan.totalCalories}
                  </div>
                  <div style={{ color: 'var(--gray-500)', fontSize: '14px' }}>kcal</div>
                </div>
                <div>
                  <div style={{ color: 'var(--gray-600)', fontSize: '14px', marginBottom: '4px' }}>Total Protein</div>
                  <div style={{ fontSize: '32px', fontWeight: '700', color: 'var(--secondary)' }}>
                    {plan.totalProtein}
                  </div>
                  <div style={{ color: 'var(--gray-500)', fontSize: '14px' }}>grams</div>
                </div>
              </div>
            </div>

            <div style={{ display: 'grid', gap: '24px' }}>
              {plan.meals.map((meal, idx) => (
                <div 
                  key={idx} 
                  style={{ 
                    padding: '24px',
                    background: 'var(--gray-50)',
                    borderRadius: 'var(--radius)',
                    border: '2px solid var(--gray-200)',
                    transition: 'all 0.2s ease'
                  }}
                >
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'start', marginBottom: '12px' }}>
                    <h3 style={{ margin: 0, fontSize: '20px', color: 'var(--gray-900)' }}>{meal.name}</h3>
                    <div style={{ display: 'flex', gap: '16px', fontSize: '14px' }}>
                      <span style={{ 
                        padding: '6px 12px',
                        background: 'var(--white)',
                        borderRadius: '20px',
                        fontWeight: '600',
                        color: 'var(--primary)'
                      }}>
                        {meal.calories} kcal
                      </span>
                      <span style={{ 
                        padding: '6px 12px',
                        background: 'var(--white)',
                        borderRadius: '20px',
                        fontWeight: '600',
                        color: 'var(--secondary)'
                      }}>
                        {meal.protein}g protein
                      </span>
                    </div>
                  </div>
                  <p style={{ 
                    color: 'var(--gray-600)', 
                    fontSize: '15px',
                    lineHeight: '1.6',
                    margin: 0
                  }}>
                    {meal.items}
                  </p>
                </div>
              ))}
            </div>
          </div>
        )}

        {plan?.budgetRecommendations && plan.budgetRecommendations.length > 0 && (
          <div className="card" style={{ 
            background: 'linear-gradient(135deg, rgba(245, 158, 11, 0.1) 0%, rgba(217, 119, 6, 0.1) 100%)',
            border: '2px solid rgba(245, 158, 11, 0.2)'
          }}>
            <h3 style={{ marginBottom: '12px', color: 'var(--gray-900)' }}>Budget Recommendations</h3>
            {plan.budgetRecommendations.map((rec, idx) => (
              <p key={idx} style={{ margin: '8px 0', color: 'var(--gray-700)', fontSize: '15px' }}>
                {rec}
              </p>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default Diet;

