import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { FcGoogle } from 'react-icons/fc';
import './Auth.css';

const Signup = () => {
  const [formData, setFormData] = useState({ name: '', email: '', password: '', confirmPassword: '' });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const navigate = useNavigate();

  // Track which fields are filled for the progress indicator
  const progress = Object.values(formData).filter(v => v !== '').length / 4 * 100;

  const handleSignup = async (e) => {
    e.preventDefault();
    if (formData.password !== formData.confirmPassword) return setError('Passwords do not match');
    setLoading(true);
    // ... your fetch logic ...
    navigate('/verify-otp', { state: { email: formData.email } });
  };

  return (
    <div className="auth-container">
      <div className="auth-layout">
        {/* Left Side: Dynamic Pipeline */}
        <div className="auth-spotlight">
          <div className="brand-chip">Revenue Lens</div>
          <h1>Join the modern data revolution</h1>
          
          <div className="progress-container">
            <div className="progress-bar"><div style={{ width: `${progress}%` }}></div></div>
            <p className="progress-text">{progress === 100 ? "Ready to launch!" : "Complete your profile to start"}</p>
          </div>

          <div className="feature-list">
            <div className="feature-item"><span>✓</span> <b>Instant Setup:</b> Connect your DB in seconds.</div>
            <div className="feature-item"><span>✓</span> <b>LLM:</b> Generate SQL with natural language.</div>
            <div className="feature-item"><span>✓</span> <b>Smart Exports:</b> Automated branded reports.</div>
          </div>
        </div>

        {/* Right Side: Enhanced Form */}
        <div className="auth-card-wrapper">
          <div className="auth-card">
            <div className="auth-header">
              <h2>Create your account</h2>
              <p>Start your free workspace today</p>
            </div>
            
            <button className="google-btn"><FcGoogle size={20}/> Sign up with Google</button>
            <div className="divider"><span>OR</span></div>

            <form onSubmit={handleSignup} className="auth-form">
              <div className="form-group floating">
                <input type="text" placeholder=" " value={formData.name} onChange={(e) => setFormData({...formData, name: e.target.value})} required />
                <label>Full Name</label>
              </div>
              <div className="form-group floating">
                <input type="email" placeholder=" " value={formData.email} onChange={(e) => setFormData({...formData, email: e.target.value})} required />
                <label>Work Email</label>
              </div>
              <div className="form-row">
                <div className="form-group floating">
                  <input type="password" placeholder=" " value={formData.password} onChange={(e) => setFormData({...formData, password: e.target.value})} required />
                  <label>Password</label>
                </div>
                <div className="form-group floating">
                  <input type="password" placeholder=" " value={formData.confirmPassword} onChange={(e) => setFormData({...formData, confirmPassword: e.target.value})} required />
                  <label>Confirm Password</label>
                </div>
              </div>
              <button type="submit" className="btn-primary" disabled={loading}>{loading ? 'Creating...' : 'Create Account'}</button>
            </form>
            <p className="auth-footer">Already have an account? <Link to="/login">Login</Link></p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Signup;