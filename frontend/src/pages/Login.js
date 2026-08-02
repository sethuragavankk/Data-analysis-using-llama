import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { FcGoogle } from 'react-icons/fc';
import './Auth.css';

const Login = ({ onLoginSuccess }) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [capsLock, setCapsLock] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    try {
      const response = await fetch('http://localhost:5000/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password })
      });
      const data = await response.json();
      if (data.success) {
        localStorage.setItem('authToken', data.token);
        localStorage.setItem('user', JSON.stringify(data.user));
        if (onLoginSuccess) onLoginSuccess();
        navigate(data.user?.role === 'admin' ? '/admin' : '/dashboard');
      } else {
        setError(data.message || 'Login failed');
      }
    } catch (err) {
      setError('Failed to connect to server');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-container">
      <div className="auth-layout">
        
        {/* Left Side: Pipeline & Live Console */}
        <div className="auth-spotlight">
          <div className="brand-chip">Revenue Lens AI</div>
          <h1>Turn raw data into revenue playbooks</h1>
          
          {/* Animated Console */}
          <div className="typewriter-console">
            <div className="line">1. Prompt: "Show me Q3 revenue by region"</div>
            <div className="line">2. Mapping: [raw_data.csv] ➔ DB Schema</div>
            <div className="line">3. Executing: AI-SQL Query Generated...</div>
            <div className="line">4. Success: Report and Charts compiled</div>
          </div>

          <div className="pipeline-viz">
            <div className="step"><span>01</span> Upload Data</div>
            <div className="step"><span>02</span> Natural Language Query</div>
            <div className="step"><span>03</span> AI-SQL Transformation</div>
            <div className="step"><span>04</span> Automated Reporting</div>
          </div>
          
          <div className="stats-grid">
            <div className="stat-card">
              <span>500+</span>
              <p>Dashboards automated</p>
            </div>
            <div className="stat-card">
              <span>92%</span>
              <p>Faster decision cycles</p>
            </div>
          </div>
        </div>

        {/* Right Side: Centered, Non-stretched Auth Form */}
        <div className="auth-card-wrapper">
          <div className={`auth-card ${error ? 'shake' : ''}`}>
            <div className="auth-header">
              <h2>Welcome back</h2>
              <p>Sign in to your workspace</p>
            </div>

            <button className="google-btn">
              <FcGoogle size={20} /> Continue with Google
            </button>
            
            <div className="divider"><span>OR</span></div>
            
            {error && <div className="error-message">{error}</div>}

            <form onSubmit={handleLogin} className="auth-form">
              <div className="form-group floating">
                <input 
                  type="email" 
                  value={email} 
                  onChange={(e) => setEmail(e.target.value)} 
                  placeholder=" " 
                  required 
                />
                <label>Email Address</label>
              </div>

              <div className="form-group floating">
                <input 
                  type={showPassword ? "text" : "password"} 
                  value={password} 
                  onChange={(e) => setPassword(e.target.value)}
                  onKeyUp={(e) => setCapsLock(e.getModifierState('CapsLock'))}
                  placeholder=" " 
                  required 
                />
                <label>Password</label>
                <button 
                  type="button" 
                  className="toggle-pass" 
                  onClick={() => setShowPassword(!showPassword)}
                >
                  {showPassword ? 'Hide' : 'Show'}
                </button>
                {capsLock && <div className="caps-warn">Caps Lock is active</div>}
              </div>

              <button type="submit" className="btn-primary btn-full" disabled={loading}>
                {loading ? <div className="spinner" /> : 'Sign in to workspace'}
              </button>
            </form>

            <p className="auth-footer">
              Don't have an account? <Link to="/signup">Create one</Link>
            </p>
          </div>
        </div>

      </div>
    </div>
  );
};

export default Login;