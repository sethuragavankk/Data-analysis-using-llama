import React, { useState } from 'react';
import { useLocation, useNavigate, Link } from 'react-router-dom';
import './Auth.css';

const VerifyOtp = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const [email, setEmail] = useState(location.state?.email || '');
  const [otp, setOtp] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleVerify = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const response = await fetch('http://localhost:5000/api/auth/verify-otp', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, otp }),
      });
      const data = await response.json();
      if (data.success) {
        localStorage.setItem('authToken', data.token);
        localStorage.setItem('user', JSON.stringify(data.user));
        navigate('/chat-rooms');
      } else {
        setError(data.message || 'OTP verification failed');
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
        {/* Left Side: Consistent Spotlight */}
        <div className="auth-spotlight">
          <div className="brand-chip">Security Step</div>
          <h1>Verify your identity</h1>
          <p>Please enter the 6-digit code sent to your email to complete your registration.</p>
        </div>

        {/* Right Side: Centered OTP Card */}
        <div className="auth-card-wrapper">
          <div className="auth-card">
            <div className="auth-header">
              <h2>Enter Verification Code</h2>
              <p>Sent to: <strong>{email}</strong></p>
            </div>

            {error && <div className="error-message">{error}</div>}

            <form onSubmit={handleVerify} className="auth-form">
              <div className="form-group floating">
                <input type="text" value={otp} onChange={(e) => setOtp(e.target.value)} placeholder=" " required maxLength="6" />
                <label>6-Digit OTP</label>
              </div>

              <button type="submit" className="btn-primary btn-full" disabled={loading}>
                {loading ? <div className="spinner" /> : 'Verify Account'}
              </button>
            </form>

            <p className="auth-footer">
              Didn't receive the code? <Link to="/signup">Resend</Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default VerifyOtp;