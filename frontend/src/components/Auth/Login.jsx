import React, { useState } from 'react';
import { useAuth } from '../../context/AuthContext';
import { FiMail, FiLock, FiLogIn } from 'react-icons/fi';

function Login({ onToggle }) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const { login } = useAuth();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
    await login(email, password);
    // Do NOT setLoading(false) here. 
    // The component will unmount immediately upon success.
  } catch (err) {
    setError(err.response?.data?.message || 'Login failed');
    setLoading(false); // Only stop loading if there is an error
  }
};

  return (
    <div className="auth-container">
      <div className="auth-box">
        <h2>🌙 Welcome Back</h2>
        <p className="auth-subtitle">Login to continue your quest</p>

        {error && <div className="error-message">{error}</div>}

        <form onSubmit={handleSubmit} className="auth-form">
          <div className="input-group">
            <FiMail className="input-icon" />
            <input
              type="email"
              placeholder="Email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>

          <div className="input-group">
            <FiLock className="input-icon" />
            <input
              type="password"
              placeholder="Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </div>

          <button type="submit" className="auth-button" disabled={loading}>
            <FiLogIn /> {loading ? 'Logging in...' : 'Login'}
          </button>
        </form>

        <p className="auth-toggle">
          Don't have an account?{' '}
          <span onClick={onToggle}>Register here</span>
        </p>
      </div>
    </div>
  );
}

export default Login;