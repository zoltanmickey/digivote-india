import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';

const API = 'https://digivote-backend-dnfq.onrender.com/api';

function AdminLogin() {
  const navigate = useNavigate();
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  const handleLogin = async () => {
    if (!username || !password) {
      setError('Please enter username and password');
      return;
    }
    setLoading(true);
    setError('');
    try {
      const res = await axios.post(`${API}/auth/login`, { username, password });
      localStorage.setItem('adminToken', res.data.token);
      localStorage.setItem('adminUsername', res.data.username);
      navigate('/admin/dashboard');
    } catch (err) {
      setError(err.response?.data?.message || 'Invalid credentials');
    }
    setLoading(false);
  };

  return (
    <div style={styles.container}>

      {/* Left Panel */}
      <div style={styles.leftPanel}>
        <div style={styles.leftContent}>
          <span style={styles.leftLogo}>🗳️ DigiVote India</span>
          <h1 style={styles.leftTitle}>Election Management Portal</h1>
          <p style={styles.leftText}>
            Secure access for authorised election officials only.
            Monitor voter turnout, view audit logs, and manage the election process.
          </p>
          <div style={styles.featureList}>
            {[
              { icon: '📊', text: 'Real-time vote statistics' },
              { icon: '👥', text: 'Complete voter registry' },
              { icon: '📋', text: 'Full audit trail logs' },
              { icon: '🔄', text: 'Election reset controls' },
            ].map((f, i) => (
              <div key={i} style={styles.featureItem}>
                <span style={styles.featureIcon}>{f.icon}</span>
                <span style={styles.featureText}>{f.text}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Right Panel */}
      <div style={styles.rightPanel}>
        <div style={styles.formCard}>
          <div style={styles.formHeader}>
            <div style={styles.shieldIcon}>🛡️</div>
            <h2 style={styles.formTitle}>Admin Login</h2>
            <p style={styles.formSubtitle}>Authorised Personnel Only</p>
          </div>

          <div style={styles.formBody}>
            <label style={styles.label}>Username</label>
            <input
              style={styles.input}
              type="text"
              placeholder="Enter username"
              value={username}
              onChange={e => setUsername(e.target.value)}
            />

            <label style={styles.label}>Password</label>
            <div style={styles.passwordWrapper}>
              <input
                style={styles.passwordInput}
                type={showPassword ? 'text' : 'password'}
                placeholder="Enter password"
                value={password}
                onChange={e => setPassword(e.target.value)}
                onKeyDown={e => e.key === 'Enter' && handleLogin()}
              />
              <button
                style={styles.eyeBtn}
                onClick={() => setShowPassword(!showPassword)}
              >
                {showPassword ? '🙈' : '👁️'}
              </button>
            </div>

            {error && (
              <div style={styles.errorBox}>
                ⚠️ {error}
              </div>
            )}

            <button
              style={styles.btn}
              onClick={handleLogin}
              disabled={loading}
            >
              {loading ? '⏳ Logging in...' : '🔐 Login to Dashboard'}
            </button>

            <button
              style={styles.btnBack}
              onClick={() => navigate('/')}
            >
              ← Back to Home
            </button>
          </div>

          <div style={styles.warningBox}>
            <p style={styles.warningText}>
              ⚠️ Unauthorised access is a punishable offence under the IT Act 2000.
              All login attempts are logged and monitored.
            </p>
          </div>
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
  },
  leftPanel: {
    flex: 1,
    background: '#16213e',
    borderRight: '1px solid #2a2a4a',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    padding: '60px 50px',
  },
  leftContent: {
    maxWidth: '400px',
  },
  leftLogo: {
    color: '#AFA9EC',
    fontSize: '16px',
    fontWeight: '600',
    display: 'block',
    marginBottom: '32px',
  },
  leftTitle: {
    fontSize: '32px',
    fontWeight: '700',
    color: '#ffffff',
    lineHeight: '1.3',
    margin: '0 0 20px',
  },
  leftText: {
    color: '#555',
    fontSize: '15px',
    lineHeight: '1.7',
    margin: '0 0 36px',
  },
  featureList: {
    display: 'flex',
    flexDirection: 'column',
    gap: '16px',
  },
  featureItem: {
    display: 'flex',
    alignItems: 'center',
    gap: '12px',
  },
  featureIcon: {
    fontSize: '20px',
    width: '36px',
    height: '36px',
    background: '#1a1a2e',
    borderRadius: '8px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
  },
  featureText: {
    color: '#888',
    fontSize: '14px',
  },
  rightPanel: {
    flex: 1,
    background: '#1a1a2e',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    padding: '60px 50px',
  },
  formCard: {
    width: '100%',
    maxWidth: '400px',
  },
  formHeader: {
    textAlign: 'center',
    marginBottom: '36px',
  },
  shieldIcon: {
    fontSize: '48px',
    display: 'block',
    marginBottom: '16px',
  },
  formTitle: {
    fontSize: '28px',
    fontWeight: '700',
    color: '#ffffff',
    margin: '0 0 8px',
  },
  formSubtitle: {
    color: '#555',
    fontSize: '14px',
    margin: 0,
  },
  formBody: {
    display: 'flex',
    flexDirection: 'column',
    gap: '4px',
    marginBottom: '20px',
  },
  label: {
    fontSize: '12px',
    color: '#888',
    textTransform: 'uppercase',
    letterSpacing: '1px',
    fontWeight: '500',
    marginBottom: '6px',
    marginTop: '12px',
  },
  input: {
    width: '100%',
    padding: '14px 16px',
    background: '#16213e',
    border: '1px solid #2a2a4a',
    borderRadius: '8px',
    color: '#ffffff',
    fontSize: '15px',
    boxSizing: 'border-box',
    outline: 'none',
    fontFamily: "'Segoe UI', sans-serif",
  },
  passwordWrapper: {
    position: 'relative',
    display: 'flex',
    alignItems: 'center',
  },
  passwordInput: {
    width: '100%',
    padding: '14px 50px 14px 16px',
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
    padding: '0',
  },
  errorBox: {
    background: '#2a1a1a',
    border: '1px solid #5a2020',
    borderRadius: '8px',
    padding: '12px 16px',
    color: '#ff6b6b',
    fontSize: '14px',
    marginTop: '8px',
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
    marginTop: '20px',
    fontFamily: "'Segoe UI', sans-serif",
  },
  btnBack: {
    width: '100%',
    padding: '12px',
    background: 'transparent',
    color: '#555',
    border: '1px solid #2a2a4a',
    borderRadius: '8px',
    fontSize: '14px',
    cursor: 'pointer',
    marginTop: '10px',
    fontFamily: "'Segoe UI', sans-serif",
  },
  warningBox: {
    background: '#1a1500',
    border: '1px solid #3a3000',
    borderRadius: '8px',
    padding: '14px 16px',
  },
  warningText: {
    color: '#666',
    fontSize: '12px',
    lineHeight: '1.6',
    margin: 0,
  },
};

export default AdminLogin;