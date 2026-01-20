import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { authAPI } from '../services/api';

const Login = ({ setUser }) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      const data = await authAPI.login({ email, password });
      localStorage.setItem('token', data.token);
      setUser(data.user);
      
      if (!data.user.name || !data.user.goal) {
        navigate('/onboarding');
      } else {
        navigate('/dashboard');
      }
    } catch (err) {
      setError(err.message || 'Login failed');
    } finally {
      setLoading(false);
    }
  };

  const fillTestCredentials = () => {
    setEmail('test@example.com');
    setPassword('test123456');
  };

  return (
    <div style={{ 
      minHeight: '100vh', 
      display: 'flex', 
      alignItems: 'center', 
      justifyContent: 'center',
      padding: '20px'
    }}>
      <div className="container" style={{ maxWidth: '440px' }}>
        <div className="card" style={{ 
          background: 'rgba(255, 255, 255, 0.95)',
          backdropFilter: 'blur(10px)'
        }}>
          <div style={{ textAlign: 'center', marginBottom: '32px' }}>
            <h1 style={{ 
              fontSize: '32px', 
              fontWeight: '700',
              background: 'linear-gradient(135deg, var(--primary) 0%, var(--secondary) 100%)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              backgroundClip: 'text',
              marginBottom: '8px'
            }}>
              GetYoPhysique
            </h1>
            <p style={{ color: 'var(--gray-600)', fontSize: '16px' }}>
              Welcome back! Sign in to continue
            </p>
          </div>

          {error && <div className="error">{error}</div>}
          
          <form onSubmit={handleSubmit}>
            <div className="form-group">
              <label>Email</label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                placeholder="you@example.com"
              />
            </div>
            <div className="form-group">
              <label>Password</label>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                placeholder="••••••••"
              />
            </div>
            <button 
              type="submit" 
              className="btn btn-primary" 
              style={{ width: '100%', marginTop: '8px' }}
              disabled={loading}
            >
              {loading ? 'Signing in...' : 'Sign In'}
            </button>
          </form>

          <div style={{ 
            marginTop: '24px', 
            paddingTop: '24px', 
            borderTop: '2px solid var(--gray-100)' 
          }}>
            <button 
              type="button" 
              onClick={fillTestCredentials} 
              className="btn btn-secondary" 
              style={{ width: '100%', fontSize: '14px' }}
            >
              🔧 Fill Test Credentials (Dev)
            </button>
            <p style={{ 
              fontSize: '12px', 
              color: 'var(--gray-500)', 
              marginTop: '12px', 
              textAlign: 'center' 
            }}>
              Note: Register first to create this test account
            </p>
          </div>

          <p style={{ 
            marginTop: '24px', 
            textAlign: 'center',
            color: 'var(--gray-600)'
          }}>
            Don't have an account?{' '}
            <Link 
              to="/register" 
              style={{ 
                color: 'var(--primary)', 
                fontWeight: '600',
                textDecoration: 'none'
              }}
            >
              Create one here
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Login;

