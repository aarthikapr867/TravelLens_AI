import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { KeyRound, Mail, User, AlertCircle, Compass } from 'lucide-react';

const Register = () => {
  const { register } = useAuth();
  const navigate = useNavigate();

  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [password, setPassword] = useState("");
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);

  const handleRegisterSubmit = async (e) => {
    e.preventDefault();
    setErrors({});

    if (!username || !email || !firstName || !lastName || !password) {
      setErrors({ non_field_errors: ["Please fill in all required fields."] });
      return;
    }

    if (password.length < 6) {
      setErrors({ password: ["Password must be at least 6 characters long."] });
      return;
    }

    setLoading(true);
    const result = await register({
      username,
      email,
      first_name: firstName,
      last_name: lastName,
      password
    });
    setLoading(false);

    if (result.success) {
      navigate('/profile');
    } else {
      setErrors(result.errors);
    }
  };

  return (
    <div className="container py-5 d-flex justify-content-center align-items-center min-vh-100 animate-fade-in">
      <div className="card glass-card border p-4 shadow-lg w-100" style={{ maxWidth: '460px', borderColor: 'var(--border-color)', backgroundColor: 'var(--bg-secondary)' }}>
        
        {/* Header branding */}
        <div className="text-center mb-4">
          <Compass className="text-info mb-2" size={36} />
          <h3 className="fw-bold font-heading m-0 text-gradient">TravelLens AI</h3>
          <p className="small text-muted mt-1">Intelligent Heritage Tourism Guide</p>
        </div>

        <h4 className="fw-bold font-heading mb-3 text-center" style={{ color: 'var(--text-primary)' }}>Create Account</h4>
        
        {errors.non_field_errors && (
          <div className="alert alert-danger d-flex align-items-center gap-2 py-2.5 small" role="alert">
            <AlertCircle size={14} className="shrink-0" />
            <span>{errors.non_field_errors[0]}</span>
          </div>
        )}

        <form onSubmit={handleRegisterSubmit}>
          <div className="row g-2 mb-3">
            <div className="col-6">
              <label className="form-label small fw-semibold text-muted">First Name</label>
              <input
                type="text"
                className="form-control border shadow-none"
                placeholder="John"
                style={{ backgroundColor: 'var(--bg-primary)', color: 'var(--text-primary)', borderColor: 'var(--border-color)', fontSize: '0.9rem' }}
                value={firstName}
                onChange={(e) => setFirstName(e.target.value)}
                required
                disabled={loading}
              />
              {errors.first_name && <span className="text-danger small mt-1 d-block" style={{ fontSize: '0.75rem' }}>{errors.first_name[0]}</span>}
            </div>
            <div className="col-6">
              <label className="form-label small fw-semibold text-muted">Last Name</label>
              <input
                type="text"
                className="form-control border shadow-none"
                placeholder="Doe"
                style={{ backgroundColor: 'var(--bg-primary)', color: 'var(--text-primary)', borderColor: 'var(--border-color)', fontSize: '0.9rem' }}
                value={lastName}
                onChange={(e) => setLastName(e.target.value)}
                required
                disabled={loading}
              />
              {errors.last_name && <span className="text-danger small mt-1 d-block" style={{ fontSize: '0.75rem' }}>{errors.last_name[0]}</span>}
            </div>
          </div>

          <div className="mb-3">
            <label className="form-label small fw-semibold text-muted">Username</label>
            <div className="input-group border rounded-3 overflow-hidden">
              <span className="input-group-text bg-light border-0 text-muted" style={{ backgroundColor: 'var(--bg-primary)' }}>
                <User size={16} />
              </span>
              <input
                type="text"
                className="form-control border-0 bg-transparent shadow-none"
                placeholder="Choose username"
                style={{ color: 'var(--text-primary)', fontSize: '0.9rem' }}
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                required
                disabled={loading}
              />
            </div>
            {errors.username && <span className="text-danger small mt-1 d-block" style={{ fontSize: '0.75rem' }}>{errors.username[0]}</span>}
          </div>

          <div className="mb-3">
            <label className="form-label small fw-semibold text-muted">Email Address</label>
            <div className="input-group border rounded-3 overflow-hidden">
              <span className="input-group-text bg-light border-0 text-muted" style={{ backgroundColor: 'var(--bg-primary)' }}>
                <Mail size={16} />
              </span>
              <input
                type="email"
                className="form-control border-0 bg-transparent shadow-none"
                placeholder="john.doe@example.com"
                style={{ color: 'var(--text-primary)', fontSize: '0.9rem' }}
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                disabled={loading}
              />
            </div>
            {errors.email && <span className="text-danger small mt-1 d-block" style={{ fontSize: '0.75rem' }}>{errors.email[0]}</span>}
          </div>

          <div className="mb-3">
            <label className="form-label small fw-semibold text-muted">Password</label>
            <div className="input-group border rounded-3 overflow-hidden">
              <span className="input-group-text bg-light border-0 text-muted" style={{ backgroundColor: 'var(--bg-primary)' }}>
                <KeyRound size={16} />
              </span>
              <input
                type="password"
                className="form-control border-0 bg-transparent shadow-none"
                placeholder="Choose strong password"
                style={{ color: 'var(--text-primary)', fontSize: '0.9rem' }}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                disabled={loading}
              />
            </div>
            {errors.password && <span className="text-danger small mt-1 d-block" style={{ fontSize: '0.75rem' }}>{errors.password[0]}</span>}
          </div>

          <button type="submit" className="btn btn-premium w-100 mt-2 py-2" disabled={loading}>
            {loading ? 'Creating account...' : 'Create Account'}
          </button>
        </form>

        <p className="text-center mt-3 small text-muted mb-0">
          Already registered? <Link to="/login" className="fw-semibold text-decoration-none" style={{ color: 'var(--color-secondary)' }}>Login here</Link>
        </p>
      </div>
    </div>
  );
};

export default Register;
