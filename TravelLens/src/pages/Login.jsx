import React, { useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { KeyRound, Mail, User, AlertCircle, Compass } from 'lucide-react';

const Login = () => {
  const { login, forgotPassword } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  // Forgot password state
  const [showForgot, setShowForgot] = useState(false);
  const [forgotUser, setForgotUser] = useState("");
  const [forgotEmail, setForgotEmail] = useState("");
  const [forgotNewPass, setForgotNewPass] = useState("");
  const [forgotMessage, setForgotMessage] = useState("");
  const [forgotError, setForgotError] = useState("");

  const from = location.state?.from?.pathname || '/';

  const handleLoginSubmit = async (e) => {
    e.preventDefault();
    if (!username || !password) {
      setError("Please fill in all fields.");
      return;
    }
    setError("");
    setLoading(true);

    const result = await login(username, password);
    setLoading(false);
    
    if (result.success) {
      navigate(from, { replace: true });
    } else {
      setError(result.error);
    }
  };

  const handleForgotSubmit = async (e) => {
    e.preventDefault();
    setForgotError("");
    setForgotMessage("");

    if (!forgotUser || !forgotEmail || !forgotNewPass) {
      setForgotError("Please fill in all fields.");
      return;
    }

    setLoading(true);
    const result = await forgotPassword({
      username: forgotUser,
      email: forgotEmail,
      new_password: forgotNewPass
    });
    setLoading(false);

    if (result.success) {
      setForgotMessage(result.message);
      // Reset inputs
      setForgotUser("");
      setForgotEmail("");
      setForgotNewPass("");
      setTimeout(() => {
        setShowForgot(false);
        setForgotMessage("");
      }, 3000);
    } else {
      setForgotError(result.error);
    }
  };

  return (
    <div className="container py-5 d-flex justify-content-center align-items-center min-vh-100 animate-fade-in">
      <div className="card glass-card border p-4 shadow-lg w-100" style={{ maxWidth: '420px', borderColor: 'var(--border-color)', backgroundColor: 'var(--bg-secondary)' }}>
        
        {/* Header branding */}
        <div className="text-center mb-4">
          <Compass className="text-info mb-2" size={36} />
          <h3 className="fw-bold font-heading m-0 text-gradient">TravelLens AI</h3>
          <p className="small text-muted mt-1">Intelligent Heritage Tourism Guide</p>
        </div>

        {/* Regular Login Form */}
        {!showForgot ? (
          <>
            <h4 className="fw-bold font-heading mb-3 text-center" style={{ color: 'var(--text-primary)' }}>Welcome Back</h4>
            
            {error && (
              <div className="alert alert-danger d-flex align-items-center gap-2 py-2.5 small" role="alert">
                <AlertCircle size={14} className="shrink-0" />
                <span>{error}</span>
              </div>
            )}

            <form onSubmit={handleLoginSubmit}>
              <div className="mb-3">
                <label className="form-label small fw-semibold text-muted">Username</label>
                <div className="input-group border rounded-3 overflow-hidden">
                  <span className="input-group-text bg-light border-0 text-muted" style={{ backgroundColor: 'var(--bg-primary)' }}>
                    <User size={16} />
                  </span>
                  <input
                    type="text"
                    className="form-control border-0 bg-transparent shadow-none"
                    placeholder="Enter username"
                    style={{ color: 'var(--text-primary)', fontSize: '0.9rem' }}
                    value={username}
                    onChange={(e) => setUsername(e.target.value)}
                    required
                    disabled={loading}
                  />
                </div>
              </div>

              <div className="mb-3">
                <div className="d-flex justify-content-between align-items-center mb-1">
                  <label className="form-label small fw-semibold text-muted mb-0">Password</label>
                  <button
                    type="button"
                    className="btn btn-link text-decoration-none p-0 small fw-medium"
                    style={{ fontSize: '0.75rem', color: 'var(--color-secondary)' }}
                    onClick={() => setShowForgot(true)}
                  >
                    Forgot Password?
                  </button>
                </div>
                <div className="input-group border rounded-3 overflow-hidden">
                  <span className="input-group-text bg-light border-0 text-muted" style={{ backgroundColor: 'var(--bg-primary)' }}>
                    <KeyRound size={16} />
                  </span>
                  <input
                    type="password"
                    className="form-control border-0 bg-transparent shadow-none"
                    placeholder="Enter password"
                    style={{ color: 'var(--text-primary)', fontSize: '0.9rem' }}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    required
                    disabled={loading}
                  />
                </div>
              </div>

              <button type="submit" className="btn btn-premium w-100 mt-2 py-2" disabled={loading}>
                {loading ? 'Signing in...' : 'Sign In'}
              </button>
            </form>

            <p className="text-center mt-3 small text-muted mb-0">
              New to TravelLens? <Link to="/register" className="fw-semibold text-decoration-none" style={{ color: 'var(--color-secondary)' }}>Create an account</Link>
            </p>
          </>
        ) : (
          /* Forgot Password form */
          <>
            <h4 className="fw-bold font-heading mb-2 text-center" style={{ color: 'var(--text-primary)' }}>Reset Password</h4>
            <p className="small text-muted text-center mb-4">Provide details to reset your password instantly.</p>
            
            {forgotError && (
              <div className="alert alert-danger d-flex align-items-center gap-2 py-2.5 small" role="alert">
                <AlertCircle size={14} className="shrink-0" />
                <span>{forgotError}</span>
              </div>
            )}

            {forgotMessage && (
              <div className="alert alert-success d-flex align-items-center gap-2 py-2.5 small" role="alert">
                <AlertCircle size={14} className="shrink-0" />
                <span>{forgotMessage}</span>
              </div>
            )}

            <form onSubmit={handleForgotSubmit}>
              <div className="mb-3">
                <label className="form-label small fw-semibold text-muted">Username</label>
                <input
                  type="text"
                  className="form-control border shadow-none"
                  placeholder="Your username"
                  style={{ backgroundColor: 'var(--bg-primary)', color: 'var(--text-primary)', borderColor: 'var(--border-color)', fontSize: '0.9rem' }}
                  value={forgotUser}
                  onChange={(e) => setForgotUser(e.target.value)}
                  required
                  disabled={loading}
                />
              </div>

              <div className="mb-3">
                <label className="form-label small fw-semibold text-muted">Email Address</label>
                <input
                  type="email"
                  className="form-control border shadow-none"
                  placeholder="your.email@example.com"
                  style={{ backgroundColor: 'var(--bg-primary)', color: 'var(--text-primary)', borderColor: 'var(--border-color)', fontSize: '0.9rem' }}
                  value={forgotEmail}
                  onChange={(e) => setForgotEmail(e.target.value)}
                  required
                  disabled={loading}
                />
              </div>

              <div className="mb-3">
                <label className="form-label small fw-semibold text-muted">New Password</label>
                <input
                  type="password"
                  className="form-control border shadow-none"
                  placeholder="Min 6 characters"
                  style={{ backgroundColor: 'var(--bg-primary)', color: 'var(--text-primary)', borderColor: 'var(--border-color)', fontSize: '0.9rem' }}
                  value={forgotNewPass}
                  onChange={(e) => setForgotNewPass(e.target.value)}
                  required
                  disabled={loading}
                />
              </div>

              <button type="submit" className="btn btn-premium w-100 mt-2 py-2" disabled={loading}>
                {loading ? 'Processing...' : 'Reset Password'}
              </button>
              
              <button
                type="button"
                className="btn btn-outline-secondary w-100 mt-2 py-2 rounded-pill small fw-medium"
                onClick={() => {
                  setShowForgot(false);
                  setForgotError("");
                }}
                disabled={loading}
                style={{ borderColor: 'var(--border-color)', color: 'var(--text-secondary)' }}
              >
                Back to Login
              </button>
            </form>
          </>
        )}
      </div>
    </div>
  );
};

export default Login;
