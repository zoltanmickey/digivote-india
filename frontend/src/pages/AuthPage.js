import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';

const API = 'https://digivote-backend-dnfq.onrender.com/api';

function AuthPage() {
  const navigate = useNavigate();
  const [isLogin, setIsLogin] = useState(true);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  const handleSubmit = async () => {
    setError('');

    if (!email || !password) {
      setError('Please fill in all fields');
      return;
    }

    if (!isLogin) {
      if (!name) { setError('Please enter your name'); return; }
      if (password.length < 6) { setError('Password must be at least 6 characters'); return; }
      if (password !== confirmPassword) { setError('Passwords do not match'); return; }
    }

    setLoading(true);
    try {
      const endpoint = isLogin ? '/users/login' : '/users/register';
      const payload = isLogin
        ? { email, password }
        : { name, email, password };

      const res = await axios.post(`${API}${endpoint}`, payload);

      localStorage.setItem('userToken', res.data.token);
      localStorage.setItem('userName', res.data.name);
      localStorage.setItem('userEmail', res.data.email);

      navigate('/home');
    } catch (err) {
      setError(err.response?.data?.message || 'Something went wrong');
    }
    setLoading(false);
  };

  return (
    <div style={styles.container}>

      {/* Left Panel */}
      <div style={styles.leftPanel}>
        <div style={styles.leftContent}>
          <span style={styles.logo}>🗳️ DigiVote India</span>
          <h1 style={styles.leftTitle}>
            The World's Largest Democracy,<br />Now Digital.
          </h1>
          <p style={styles.leftText}>
            Secure, transparent, and accessible voting for every Indian citizen.
            Powered by Aadhaar biometric authentication.
          </p>

          <div style={styles.featureList}>
            {[
              { icon: '🔐', text: 'Aadhaar-based identity verification' },
              { icon: '📱', text: 'OTP protected voting process' },
              { icon: '📷', text: 'Live face recognition scan' },
              { icon: '📊', text: 'Real-time transparent results' },
            ].map((f, i) => (
              <div key={i} style={styles.featureItem}>
                <span style={styles.featureIcon}>{f.icon}</span>
                <span style={styles.featureText}>{f.text}</span>
              </div>
            ))}
          </div>

          <div style={styles.electionBadge}>
            🇮🇳 &nbsp; Lok Sabha General Election 2026
          </div>
        </div>
      </div>

      {/* Right Panel */}
      <div style={styles.rightPanel}>
        <div style={styles.formCard}>

          {/* Toggle */}
          <div style={styles.toggle}>
            <button
              style={{
                ...styles.toggleBtn,
                background: isLogin ? '#7F77DD' : 'transparent',
                color: isLogin ? 'white' : '#555',
              }}
              onClick={() => { setIsLogin(true); setError(''); }}
            >
              Login
            </button>
            <button
              style={{
                ...styles.toggleBtn,
                background: !isLogin ? '#7F77DD' : 'transparent',
                color: !isLogin ? 'white' : '#555',
              }}
              onClick={() => { setIsLogin(false); setError(''); }}
            >
              Register
            </button>
          </div>

          <h2 style={styles.formTitle}>
            {isLogin ? 'Welcome Back' : 'Create Account'}
          </h2>
          <p style={styles.formSubtitle}>
            {isLogin
              ? 'Login to access your voting portal'
              : 'Register to participate in the election'}
          </p>

          {/* Name field — register only */}
          {!isLogin && (
            <div style={styles.fieldGroup}>
              <label style={styles.label}>Full Name</label>
              <input
                style={styles.input}
                type="text"
                placeholder="Enter your full name"
                value={name}
                onChange={e => setName(e.target.value)}
              />
            </div>
          )}

          {/* Email */}
          <div style={styles.fieldGroup}>
            <label style={styles.label}>Email Address</label>
            <input
              style={styles.input}
              type="email"
              placeholder="Enter your email"
              value={email}
              onChange={e => setEmail(e.target.value)}
            />
          </div>

          {/* Password */}
          <div style={styles.fieldGroup}>
            <label style={styles.label}>Password</label>
            <div style={styles.passwordRow}>
              <input
                style={styles.passwordInput}
                type={showPassword ? 'text' : 'password'}
                placeholder="Enter your password"
                value={password}
                onChange={e => setPassword(e.target.value)}
                onKeyDown={e => e.key === 'Enter' && handleSubmit()}
              />
              <button
                style={styles.eyeBtn}
                onClick={() => setShowPassword(!showPassword)}
              >
                {showPassword ? '🙈' : '👁️'}
              </button>
            </div>
          </div>

          {/* Confirm Password — register only */}
          {!isLogin && (
            <div style={styles.fieldGroup}>
              <label style={styles.label}>Confirm Password</label>
              <input
                style={styles.input}
                type="password"
                placeholder="Re-enter your password"
                value={confirmPassword}
                onChange={e => setConfirmPassword(e.target.value)}
              />
            </div>
          )}

          {error && (
            <div style={styles.errorBox}>
              ⚠️ {error}
            </div>
          )}

          <button
            style={styles.btn}
            onClick={handleSubmit}
            disabled={loading}
          >
            {loading
              ? '⏳ Please wait...'
              : isLogin ? '🔐 Login' : '✅ Create Account'}
          </button>

          <p style={styles.switchText}>
            {isLogin ? "Don't have an account? " : 'Already have an account? '}
            <span
              style={styles.switchLink}
              onClick={() => { setIsLogin(!isLogin); setError(''); }}
            >
              {isLogin ? 'Register here' : 'Login here'}
            </span>
          </p>

          <div style={styles.divider}>
            <div style={styles.dividerLine} />
            <span style={styles.dividerText}>or</span>
            <div style={styles.dividerLine} />
          </div>

          <button
            style={styles.adminBtn}
            onClick={() => navigate('/admin')}
          >
            🛡️ Admin Login
          </button>

        </div>
      </div>

    </div>
  );
}

const styles = {
  container: {
    minHeight: '100vh',
    display: 'flex',
    fontFamily: "'Segoe UI', sans-serif",
    background: '#1a1a2e',
  },
  leftPanel: {
    flex: 1.2,
    background: '#16213e',
    borderRight: '1px solid #2a2a4a',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    padding: '60px 50px',
  },
  leftContent: {
    maxWidth: '420px',
  },
  logo: {
    color: '#AFA9EC',
    fontSize: '16px',
    fontWeight: '600',
    display: 'block',
    marginBottom: '36px',
  },
  leftTitle: {
    fontSize: '34px',
    fontWeight: '700',
    color: '#ffffff',
    lineHeight: '1.3',
    margin: '0 0 20px',
  },
  leftText: {
    color: '#555',
    fontSize: '15px',
    lineHeight: '1.8',
    margin: '0 0 36px',
  },
  featureList: {
    display: 'flex',
    flexDirection: 'column',
    gap: '14px',
    marginBottom: '36px',
  },
  featureItem: {
    display: 'flex',
    alignItems: 'center',
    gap: '12px',
  },
  featureIcon: {
    fontSize: '18px',
    width: '38px',
    height: '38px',
    background: '#1a1a2e',
    border: '1px solid #2a2a4a',
    borderRadius: '8px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    flexShrink: 0,
  },
  featureText: {
    color: '#777',
    fontSize: '14px',
  },
  electionBadge: {
    display: 'inline-block',
    background: '#1a1a2e',
    border: '1px solid #2a2a4a',
    color: '#7F77DD',
    fontSize: '12px',
    padding: '8px 20px',
    borderRadius: '20px',
    letterSpacing: '0.5px',
  },
  rightPanel: {
    flex: 1,
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    padding: '60px 50px',
  },
  formCard: {
    width: '100%',
    maxWidth: '400px',
  },
  toggle: {
    display: 'flex',
    background: '#16213e',
    border: '1px solid #2a2a4a',
    borderRadius: '10px',
    padding: '4px',
    marginBottom: '28px',
    gap: '4px',
  },
  toggleBtn: {
    flex: 1,
    padding: '10px',
    border: 'none',
    borderRadius: '8px',
    fontSize: '14px',
    fontWeight: '600',
    cursor: 'pointer',
    fontFamily: "'Segoe UI', sans-serif",
    transition: 'all 0.2s',
  },
  formTitle: {
    fontSize: '26px',
    fontWeight: '700',
    color: '#ffffff',
    margin: '0 0 6px',
  },
  formSubtitle: {
    color: '#555',
    fontSize: '14px',
    margin: '0 0 28px',
  },
  fieldGroup: {
    marginBottom: '16px',
  },
  label: {
    display: 'block',
    fontSize: '12px',
    color: '#888',
    textTransform: 'uppercase',
    letterSpacing: '1px',
    fontWeight: '500',
    marginBottom: '8px',
  },
  input: {
    width: '100%',
    padding: '13px 16px',
    background: '#16213e',
    border: '1px solid #2a2a4a',
    borderRadius: '8px',
    color: '#ffffff',
    fontSize: '15px',
    boxSizing: 'border-box',
    outline: 'none',
    fontFamily: "'Segoe UI', sans-serif",
  },
  passwordRow: {
    position: 'relative',
    display: 'flex',
    alignItems: 'center',
  },
  passwordInput: {
    width: '100%',
    padding: '13px 50px 13px 16px',
    background: '#16213e',
    border: '1px solid #2a2a4a',
    borderRadius: '8px',
    color: '#ffffff',
    fontSize: '15px',
    boxSizing: 'border-box',
    outline: 'none',
    fontFamily: "'Segoe UI', sans-serif",
  },
  eyeBtn: {
    position: 'absolute',
    right: '12px',
    background: 'transparent',
    border: 'none',
    cursor: 'pointer',
    fontSize: '18px',
    padding: 0,
  },
  errorBox: {
    background: '#2a1a1a',
    border: '1px solid #5a2020',
    borderRadius: '8px',
    padding: '12px 16px',
    color: '#ff6b6b',
    fontSize: '14px',
    marginBottom: '16px',
  },
  btn: {
    width: '100%',
    padding: '14px',
    background: '#7F77DD',
    color: 'white',
    border: 'none',
    borderRadius: '8px',
    fontSize: '16px',
    fontWeight: '600',
    cursor: 'pointer',
    marginBottom: '16px',
    fontFamily: "'Segoe UI', sans-serif",
  },
  switchText: {
    color: '#555',
    fontSize: '14px',
    textAlign: 'center',
    margin: '0 0 20px',
  },
  switchLink: {
    color: '#AFA9EC',
    cursor: 'pointer',
    fontWeight: '600',
  },
  divider: {
    display: 'flex',
    alignItems: 'center',
    gap: '12px',
    marginBottom: '16px',
  },
  dividerLine: {
    flex: 1,
    height: '1px',
    background: '#2a2a4a',
  },
  dividerText: {
    color: '#444',
    fontSize: '13px',
  },
  adminBtn: {
    width: '100%',
    padding: '12px',
    background: 'transparent',
    color: '#555',
    border: '1px solid #2a2a4a',
    borderRadius: '8px',
    fontSize: '14px',
    cursor: 'pointer',
    fontFamily: "'Segoe UI', sans-serif",
  },
};

export default AuthPage;