import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';

const API = 'https://digivote-backend-dnfq.onrender.com/api';

function ProfilePage() {
  const navigate = useNavigate();
  const [aadhaar, setAadhaar] = useState('');
  const [profile, setProfile] = useState(null);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const userName = localStorage.getItem('userName');
  const userEmail = localStorage.getItem('userEmail');

  const handleSearch = async () => {
    if (aadhaar.length !== 12) {
      setError('Please enter a valid 12-digit Aadhaar number');
      return;
    }
    setLoading(true);
    setError('');
    setProfile(null);
    try {
      const res = await axios.get(`${API}/voters/profile/${aadhaar}`);
      setProfile(res.data);
    } catch (err) {
      setError(err.response?.data?.message || 'Voter not found');
    }
    setLoading(false);
  };

  return (
    <div style={styles.container}>

      {/* Header */}
      <div style={styles.header}>
        <span style={styles.headerLogo} onClick={() => navigate('/home')}>
          🗳️ DigiVote India
        </span>
        <span style={styles.headerTitle}>Voter Profile</span>
        <button style={styles.backBtn} onClick={() => navigate('/home')}>
          ← Back to Home
        </button>
      </div>

      <div style={styles.content}>

        {/* Page Title */}
        <div style={styles.pageHeader}>
          <h1 style={styles.pageTitle}>👤 Voter Profile</h1>
          <p style={styles.pageSubtitle}>
            Enter your Aadhaar number to view your voter details and voting status
          </p>
        </div>

        {/* User Info Card */}
        <div style={styles.userCard}>
          <div style={styles.userAvatar}>
            {userName?.charAt(0).toUpperCase()}
          </div>
          <div>
            <p style={styles.userName}>{userName}</p>
            <p style={styles.userEmail}>{userEmail}</p>
          </div>
        </div>

        {/* Search Box */}
        <div style={styles.searchCard}>
          <label style={styles.label}>Enter Aadhaar Number</label>
          <div style={styles.searchRow}>
            <input
              style={styles.input}
              type="text"
              maxLength={12}
              placeholder="Enter 12-digit Aadhaar"
              value={aadhaar}
              onChange={e => setAadhaar(e.target.value.replace(/\D/g, ''))}
            />
            <button
              style={styles.searchBtn}
              onClick={handleSearch}
              disabled={loading}
            >
              {loading ? '⏳' : '🔍 Search'}
            </button>
          </div>
          {error && <div style={styles.errorBox}>⚠️ {error}</div>}
        </div>

        {/* Profile Result */}
        {profile && (
          <div style={styles.profileCard}>

            {/* Voting Status Banner */}
            <div style={{
              ...styles.statusBanner,
              background: profile.has_voted ? '#0f2a1a' : '#1a1500',
              border: profile.has_voted ? '1px solid #1D9E75' : '1px solid #3a3000',
            }}>
              <span style={{
                fontSize: '28px',
                marginRight: '12px',
              }}>
                {profile.has_voted ? '✅' : '⏳'}
              </span>
              <div>
                <p style={{
                  ...styles.statusTitle,
                  color: profile.has_voted ? '#5DCAA5' : '#BA7517',
                }}>
                  {profile.has_voted ? 'Vote Cast Successfully' : 'Yet to Vote'}
                </p>
                <p style={styles.statusSubtitle}>
                  {profile.has_voted
                    ? 'This voter has participated in the election'
                    : 'This voter has not cast their vote yet'}
                </p>
              </div>
            </div>

            {/* Voter Details */}
            <div style={styles.detailsGrid}>
              <div style={styles.detailItem}>
                <p style={styles.detailLabel}>Full Name</p>
                <p style={styles.detailValue}>{profile.name}</p>
              </div>
              <div style={styles.detailItem}>
                <p style={styles.detailLabel}>Aadhaar Number</p>
                <p style={styles.detailValue}>
                  {profile.aadhaar_no.slice(0,4) + ' **** ' + profile.aadhaar_no.slice(8)}
                </p>
              </div>
              <div style={styles.detailItem}>
                <p style={styles.detailLabel}>EPIC / Voter ID</p>
                <p style={styles.detailValue}>{profile.epic_no}</p>
              </div>
              <div style={styles.detailItem}>
                <p style={styles.detailLabel}>Date of Birth</p>
                <p style={styles.detailValue}>
                  {new Date(profile.dob).toLocaleDateString('en-IN', {
                    day: 'numeric',
                    month: 'long',
                    year: 'numeric',
                  })}
                </p>
              </div>
              <div style={styles.detailItem}>
                <p style={styles.detailLabel}>Constituency</p>
                <p style={styles.detailValue}>{profile.constituency}</p>
              </div>
              <div style={styles.detailItem}>
                <p style={styles.detailLabel}>Voting Status</p>
                <p style={{
                  ...styles.detailValue,
                  color: profile.has_voted ? '#5DCAA5' : '#BA7517',
                }}>
                  {profile.has_voted ? 'Voted' : 'Not Voted'}
                </p>
              </div>
            </div>

            {/* Reference ID — only if voted */}
            {profile.has_voted && profile.ref_id && (
              <div style={styles.refIdBox}>
                <p style={styles.refIdLabel}>Vote Reference ID</p>
                <p style={styles.refIdValue}>{profile.ref_id}</p>
                <p style={styles.refIdNote}>
                  Voted on {new Date(profile.voted_at).toLocaleString('en-IN')}
                </p>
              </div>
            )}

            {/* Action Buttons */}
            <div style={styles.actionRow}>
              {!profile.has_voted && (
                <button style={styles.voteBtn} onClick={() => navigate('/vote')}>
                  🗳️ Cast Vote Now
                </button>
              )}
              <button style={styles.complaintBtn} onClick={() => navigate('/complaints')}>
                📝 Submit Complaint
              </button>
            </div>

          </div>
        )}

      </div>
    </div>
  );
}

const styles = {
  container: {
    minHeight: '100vh',
    background: '#1a1a2e',
    fontFamily: "'Segoe UI', sans-serif",
    color: '#ffffff',
  },
  header: {
    background: '#16213e',
    padding: '16px 40px',
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    borderBottom: '1px solid #2a2a4a',
  },
  headerLogo: {
    color: '#AFA9EC',
    fontSize: '18px',
    fontWeight: '600',
    cursor: 'pointer',
  },
  headerTitle: {
    color: '#555',
    fontSize: '14px',
  },
  backBtn: {
    padding: '8px 18px',
    background: 'transparent',
    color: '#555',
    border: '1px solid #2a2a4a',
    borderRadius: '6px',
    fontSize: '13px',
    cursor: 'pointer',
    fontFamily: "'Segoe UI', sans-serif",
  },
  content: {
    maxWidth: '650px',
    margin: '0 auto',
    padding: '40px 20px',
  },
  pageHeader: {
    textAlign: 'center',
    marginBottom: '32px',
  },
  pageTitle: {
    fontSize: '32px',
    fontWeight: '700',
    color: '#ffffff',
    margin: '0 0 10px',
  },
  pageSubtitle: {
    color: '#555',
    fontSize: '15px',
    margin: 0,
    lineHeight: '1.6',
  },
  userCard: {
    display: 'flex',
    alignItems: 'center',
    gap: '14px',
    background: '#16213e',
    border: '1px solid #2a2a4a',
    borderRadius: '12px',
    padding: '16px 20px',
    marginBottom: '20px',
  },
  userAvatar: {
    width: '46px',
    height: '46px',
    background: '#7F77DD',
    borderRadius: '50%',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    fontSize: '20px',
    fontWeight: '700',
    color: 'white',
    flexShrink: 0,
  },
  userName: {
    color: '#ffffff',
    fontSize: '16px',
    fontWeight: '600',
    margin: '0 0 4px',
  },
  userEmail: {
    color: '#555',
    fontSize: '13px',
    margin: 0,
  },
  searchCard: {
    background: '#16213e',
    border: '1px solid #2a2a4a',
    borderRadius: '12px',
    padding: '24px',
    marginBottom: '20px',
  },
  label: {
    display: 'block',
    fontSize: '12px',
    color: '#888',
    textTransform: 'uppercase',
    letterSpacing: '1px',
    marginBottom: '10px',
  },
  searchRow: {
    display: 'flex',
    gap: '10px',
  },
  input: {
    flex: 1,
    padding: '13px 16px',
    background: '#1a1a2e',
    border: '1px solid #2a2a4a',
    borderRadius: '8px',
    color: '#ffffff',
    fontSize: '16px',
    outline: 'none',
    fontFamily: "'Segoe UI', sans-serif",
    letterSpacing: '2px',
  },
  searchBtn: {
    padding: '13px 20px',
    background: '#7F77DD',
    color: 'white',
    border: 'none',
    borderRadius: '8px',
    fontSize: '14px',
    fontWeight: '600',
    cursor: 'pointer',
    fontFamily: "'Segoe UI', sans-serif",
    whiteSpace: 'nowrap',
  },
  errorBox: {
    background: '#2a1a1a',
    border: '1px solid #5a2020',
    borderRadius: '8px',
    padding: '12px 16px',
    color: '#ff6b6b',
    fontSize: '14px',
    marginTop: '12px',
  },
  profileCard: {
    background: '#16213e',
    border: '1px solid #2a2a4a',
    borderRadius: '16px',
    padding: '28px',
  },
  statusBanner: {
    display: 'flex',
    alignItems: 'center',
    borderRadius: '10px',
    padding: '16px 20px',
    marginBottom: '24px',
  },
  statusTitle: {
    fontSize: '16px',
    fontWeight: '700',
    margin: '0 0 4px',
  },
  statusSubtitle: {
    color: '#555',
    fontSize: '13px',
    margin: 0,
  },
  detailsGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(2, 1fr)',
    gap: '16px',
    marginBottom: '20px',
  },
  detailItem: {
    background: '#1a1a2e',
    border: '1px solid #2a2a4a',
    borderRadius: '8px',
    padding: '14px 16px',
  },
  detailLabel: {
    color: '#555',
    fontSize: '11px',
    textTransform: 'uppercase',
    letterSpacing: '1px',
    margin: '0 0 6px',
  },
  detailValue: {
    color: '#ffffff',
    fontSize: '15px',
    fontWeight: '500',
    margin: 0,
  },
  refIdBox: {
    background: '#1a1a2e',
    border: '1px solid #2a2a4a',
    borderLeft: '4px solid #7F77DD',
    borderRadius: '8px',
    padding: '16px 20px',
    marginBottom: '20px',
  },
  refIdLabel: {
    color: '#555',
    fontSize: '11px',
    textTransform: 'uppercase',
    letterSpacing: '1px',
    margin: '0 0 6px',
  },
  refIdValue: {
    color: '#AFA9EC',
    fontSize: '20px',
    fontWeight: '700',
    letterSpacing: '2px',
    fontFamily: 'monospace',
    margin: '0 0 4px',
  },
  refIdNote: {
    color: '#444',
    fontSize: '12px',
    margin: 0,
  },
  actionRow: {
    display: 'flex',
    gap: '12px',
  },
  voteBtn: {
    flex: 1,
    padding: '13px',
    background: '#7F77DD',
    color: 'white',
    border: 'none',
    borderRadius: '8px',
    fontSize: '14px',
    fontWeight: '600',
    cursor: 'pointer',
    fontFamily: "'Segoe UI', sans-serif",
  },
  complaintBtn: {
    flex: 1,
    padding: '13px',
    background: 'transparent',
    color: '#555',
    border: '1px solid #2a2a4a',
    borderRadius: '8px',
    fontSize: '14px',
    cursor: 'pointer',
    fontFamily: "'Segoe UI', sans-serif",
  },
};

export default ProfilePage;