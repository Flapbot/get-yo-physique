import React, { useState } from 'react';
import { userAPI } from '../services/api';

const Profile = ({ user, setUser }) => {
  const [formData, setFormData] = useState({
    name: user?.name || '',
    age: user?.age || '',
    gender: user?.gender || '',
    height: user?.height || '',
    currentWeight: user?.currentWeight || '',
    goal: user?.goal || ''
  });
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [saving, setSaving] = useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);
    setError('');
    setSuccess('');

    try {
      const data = await userAPI.updateProfile(formData);
      setUser(data.user);
      setSuccess('Profile updated successfully!');
    } catch (err) {
      setError(err.message || 'Failed to update profile');
    } finally {
      setSaving(false);
    }
  };

  const goalLabels = {
    lose: 'Lose Weight',
    gain: 'Gain Muscle',
    maintain: 'Maintain'
  };

  return (
    <div style={{ background: 'transparent', minHeight: '100vh', paddingBottom: '40px' }}>
      <div className="container" style={{ maxWidth: '700px' }}>
        <div className="page-header">
          <h1>Profile Settings ⚙️</h1>
          <p>Manage your account information and fitness goals</p>
        </div>

        <div className="card">
          <div className="card-header">
            <h2>Edit Profile</h2>
          </div>
          {error && <div className="error">{error}</div>}
          {success && <div className="success">{success}</div>}
          
          <form onSubmit={handleSubmit}>
            <div className="form-group">
              <label>Email</label>
              <input
                type="email"
                value={user?.email || ''}
                disabled
              />
              <p style={{ fontSize: '12px', color: 'var(--gray-500)', marginTop: '4px' }}>
                Email cannot be changed
              </p>
            </div>

            <div className="form-group">
              <label>Full Name</label>
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                placeholder="John Doe"
              />
            </div>

            <div className="grid grid-2">
              <div className="form-group">
                <label>Age</label>
                <input
                  type="number"
                  name="age"
                  value={formData.age}
                  onChange={handleChange}
                  placeholder="25"
                />
              </div>
              <div className="form-group">
                <label>Gender</label>
                <select name="gender" value={formData.gender} onChange={handleChange}>
                  <option value="">Select...</option>
                  <option value="male">Male</option>
                  <option value="female">Female</option>
                  <option value="other">Other</option>
                </select>
              </div>
            </div>

            <div className="grid grid-2">
              <div className="form-group">
                <label>Height (cm)</label>
                <input
                  type="number"
                  name="height"
                  value={formData.height}
                  onChange={handleChange}
                  placeholder="175"
                />
              </div>
              <div className="form-group">
                <label>Current Weight (kg)</label>
                <input
                  type="number"
                  step="0.1"
                  name="currentWeight"
                  value={formData.currentWeight}
                  onChange={handleChange}
                  placeholder="75.0"
                />
              </div>
            </div>

            <div className="form-group">
              <label>Fitness Goal</label>
              <select name="goal" value={formData.goal} onChange={handleChange}>
                <option value="">Select your goal...</option>
                <option value="lose">Lose Weight</option>
                <option value="gain">Gain Muscle</option>
                <option value="maintain">Maintain</option>
              </select>
            </div>

            <button 
              type="submit" 
              className="btn btn-primary" 
              style={{ width: '100%' }}
              disabled={saving}
            >
              {saving ? 'Saving Changes...' : 'Save Changes'}
            </button>
          </form>
        </div>

        {user?.goal && (
          <div className="card" style={{ 
            background: 'linear-gradient(135deg, rgba(99, 102, 241, 0.1) 0%, rgba(139, 92, 246, 0.1) 100%)',
            border: '2px solid rgba(99, 102, 241, 0.2)'
          }}>
            <h3 style={{ marginBottom: '12px' }}>Current Goal</h3>
            <div style={{ fontSize: '24px', fontWeight: '700', color: 'var(--primary)' }}>
              {goalLabels[user.goal]}
            </div>
            <p style={{ color: 'var(--gray-600)', marginTop: '8px', fontSize: '14px' }}>
              Your workout and diet plans are personalized based on this goal.
            </p>
          </div>
        )}
      </div>
    </div>
  );
};

export default Profile;

