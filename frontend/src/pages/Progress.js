import React, { useState, useEffect } from 'react';
import { progressAPI } from '../services/api';

const Progress = ({ user }) => {
  const [entries, setEntries] = useState([]);
  const [formData, setFormData] = useState({
    date: new Date().toISOString().split('T')[0],
    weight: user?.currentWeight || '',
    didWorkout: false
  });
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  useEffect(() => {
    fetchEntries();
  }, []);

  const fetchEntries = async () => {
    try {
      const data = await progressAPI.getProgress();
      setEntries(data.entries || []);
    } catch (err) {
      setError('Failed to load progress entries');
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (e) => {
    const value = e.target.type === 'checkbox' ? e.target.checked : e.target.value;
    setFormData({
      ...formData,
      [e.target.name]: value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    setError('');
    setSuccess('');

    try {
      await progressAPI.createProgress(formData);
      setSuccess('Progress logged successfully!');
      setFormData({
        date: new Date().toISOString().split('T')[0],
        weight: formData.weight,
        didWorkout: false
      });
      fetchEntries();
    } catch (err) {
      setError(err.message || 'Failed to log progress');
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) {
    return <div className="loading">Loading...</div>;
  }

  return (
    <div style={{ background: 'transparent', minHeight: '100vh', paddingBottom: '40px' }}>
      <div className="container" style={{ maxWidth: '900px' }}>
        <div className="page-header">
          <h1>Progress Tracking 📊</h1>
          <p>Track your weight and workout completion over time</p>
        </div>

        <div className="grid grid-2">
          <div className="card">
            <div className="card-header">
              <h2>Log New Entry</h2>
            </div>
            {error && <div className="error">{error}</div>}
            {success && <div className="success">{success}</div>}
            <form onSubmit={handleSubmit}>
              <div className="form-group">
                <label>Date</label>
                <input
                  type="date"
                  name="date"
                  value={formData.date}
                  onChange={handleChange}
                  required
                />
              </div>
              <div className="form-group">
                <label>Weight (kg)</label>
                <input
                  type="number"
                  step="0.1"
                  name="weight"
                  value={formData.weight}
                  onChange={handleChange}
                  required
                  placeholder="75.0"
                />
              </div>
              <div className="form-group">
                <label style={{ 
                  display: 'flex', 
                  alignItems: 'center', 
                  gap: '12px',
                  cursor: 'pointer',
                  padding: '12px',
                  background: 'var(--gray-50)',
                  borderRadius: 'var(--radius-sm)',
                  border: '2px solid var(--gray-200)'
                }}>
                  <input
                    type="checkbox"
                    name="didWorkout"
                    checked={formData.didWorkout}
                    onChange={handleChange}
                    style={{ 
                      width: '20px', 
                      height: '20px',
                      cursor: 'pointer'
                    }}
                  />
                  <span style={{ fontWeight: '500' }}>Completed workout today</span>
                </label>
              </div>
              <button 
                type="submit" 
                className="btn btn-primary" 
                style={{ width: '100%' }}
                disabled={submitting}
              >
                {submitting ? 'Logging...' : 'Log Progress'}
              </button>
            </form>
          </div>

          {entries.length > 0 && (
            <div className="card">
              <div className="card-header">
                <h2>Latest Entry</h2>
              </div>
              <div style={{ 
                background: 'linear-gradient(135deg, var(--primary) 0%, var(--secondary) 100%)',
                padding: '24px',
                borderRadius: 'var(--radius)',
                color: 'var(--white)'
              }}>
                <div style={{ marginBottom: '16px' }}>
                  <div style={{ fontSize: '14px', opacity: 0.9, marginBottom: '4px' }}>Weight</div>
                  <div style={{ fontSize: '36px', fontWeight: '700' }}>
                    {entries[0].weight} kg
                  </div>
                </div>
                <div style={{ marginBottom: '16px' }}>
                  <div style={{ fontSize: '14px', opacity: 0.9, marginBottom: '4px' }}>Date</div>
                  <div style={{ fontSize: '18px', fontWeight: '600' }}>
                    {new Date(entries[0].date).toLocaleDateString()}
                  </div>
                </div>
                <div>
                  <span className={`badge ${entries[0].didWorkout ? 'badge-success' : 'badge-danger'}`} style={{
                    background: entries[0].didWorkout ? 'rgba(255,255,255,0.3)' : 'rgba(255,255,255,0.2)',
                    color: 'var(--white)'
                  }}>
                    {entries[0].didWorkout ? '✓ Workout Done' : '✗ No Workout'}
                  </span>
                </div>
              </div>
            </div>
          )}
        </div>

        <div className="card">
          <div className="card-header">
            <h2>Progress History</h2>
          </div>
          {entries.length === 0 ? (
            <div className="empty-state">
              <p>No progress entries yet. Log your first entry above!</p>
            </div>
          ) : (
            <div style={{ overflowX: 'auto' }}>
              <table>
                <thead>
                  <tr>
                    <th>Date</th>
                    <th>Weight (kg)</th>
                    <th>Workout</th>
                  </tr>
                </thead>
                <tbody>
                  {entries.map((entry) => (
                    <tr key={entry._id}>
                      <td style={{ fontWeight: '500' }}>
                        {new Date(entry.date).toLocaleDateString()}
                      </td>
                      <td style={{ fontSize: '18px', fontWeight: '600', color: 'var(--primary)' }}>
                        {entry.weight}
                      </td>
                      <td>
                        <span className={`badge ${entry.didWorkout ? 'badge-success' : 'badge-danger'}`}>
                          {entry.didWorkout ? '✓' : '✗'}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Progress;

