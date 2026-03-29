import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';

const API = 'https://digivote-backend-dnfq.onrender.com/api';

function ComplaintPage() {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('submit');

  // Submit form state
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [complaintId, setComplaintId] = useState('');

  // Status check state
  const [checkId, setCheckId] = useState('');
  const [complaintData, setComplaintData] = useState(null);
  const [checkError, setCheckError] = useState('');
  const [checkLoading, setCheckLoading] = useState(false);

  const userName = localStorage.getItem('userName');
  const userEmail = localStorage.getItem('userEmail');

  const handleSubmit = async () => {
    if (!subject || !message) {
      setError('Please fill in all fields');
      return;
    }
    setLoading(true);
    setError('');
    try {
      const res = await axios.post(`${API}/complaints/submit`, {
        user_name: userName,
        user_email: userEmail,
        subject,
        message,
      });
      setComplaintId(res.data.complaint_id);
      setSubmitted(true);
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to submit complaint');
    }
    setLoading(false);
  };

  const handleCheckStatus = async () => {
    if (!checkId) {
      setCheckError('Please enter your complaint ID');
      return;
    }
    setCheckLoading(true);
    setCheckError('');
    setComplaintData(null);
    try {
      const res = await axios.get(`${API}/complaints/status/${checkId}`);
      setComplaintData(res.data);
    } catch (err) {
      setCheckError(err.response?.data?.message || 'Complaint not found');
    }
    setCheckLoading(false);
  };

  const getStatusColor = (status) => {
    if (status === 'Resolved') return '#1D9E75';
    if (status === 'Under Review') return '#BA7517';
    return '#7F77DD';
  };

  return (
    <div style={styles.container}>

      {/* Header */}
      <div style={styles.header}>
        <span style={styles.headerLogo} onClick={() => navigate('/home')}>
          🗳️ DigiVote India
        </span>
        <span style={styles.headerTitle}>Complaints & Queries</span>
        <button style={styles.backBtn} onClick={() => navigate('/home')}>
          ← Back to Home
        </button>
      </div>

      <div style={styles.content}>

        {/* Page Title */}
        <div style={styles.pageHeader}>
          <h1 style={styles.pageTitle}>📝 Complaints & Queries</h1>
          <p style={styles.pageSubtitle}>
            Submit your election related complaints or queries. We will respond within 24 hours.
          </p>
        </div>

        {/* Tabs */}
        <div style={styles.tabs}>
          <button
            style={{
              ...styles.tab,
              background: activeTab === 'submit' ? '#7F77DD' : 'transparent',
              color: activeTab === 'submit' ? 'white' : '#555',
              border: activeTab === 'submit' ? '1px solid #7F77DD' : '1px solid #2a2a4a',
            }}
            onClick={() => { setActiveTab('submit'); setSubmitted(false); }}
          >
            📝 Submit Complaint
          </button>
          <button
            style={{
              ...styles.tab,
              background: activeTab === 'status' ? '#7F77DD' : 'transparent',
              color: activeTab === 'status' ? 'white' : '#555',
              border: activeTab === 'status' ? '1px solid #7F77DD' : '1px solid #2a2a4a',
            }}
            onClick={() => setActiveTab('status')}
          >
            🔍 Check Status
          </button>
        </div>

        {/* Submit Tab */}
        {activeTab === 'submit' && (
          <div style={styles.card}>
            {submitted ? (
              <div style={styles.successBox}>
                <div style={styles.successCircle}>✓</div>
                <h2 style={styles.successTitle}>Complaint Submitted!</h2>
                <p style={styles.successText}>
                  Your complaint has been received. Use the ID below to track its status.
                </p>
                <div style={styles.complaintIdBox}>
                  <p style={styles.complaintIdLabel}>Your Complaint ID</p>
                  <p style={styles.complaintIdValue}>{complaintId}</p>
                  <p style={styles.complaintIdNote}>
                    Save this ID to check your complaint status later
                  </p>
                </div>
                <button style={styles.btn} onClick={() => {
                  setActiveTab('status');
                  setCheckId(complaintId);
                }}>
                  🔍 Check Status
                </button>
                <button style={styles.btnOutline} onClick={() => {
                  setSubmitted(false);
                  setSubject('');
                  setMessage('');
                }}>
                  Submit Another
                </button>
              </div>
            ) : (
              <div>
                <div style={styles.voterInfo}>
                  <div style={styles.voterAvatar}>
                    {userName?.charAt(0).toUpperCase()}
                  </div>
                  <div>
                    <p style={styles.voterName}>{userName}</p>
                    <p style={styles.voterEmail}>{userEmail}</p>
                  </div>
                </div>

                <div style={styles.fieldGroup}>
                  <label style={styles.label}>Subject</label>
                  <select
                    style={styles.select}
                    value={subject}
                    onChange={e => setSubject(e.target.value)}
                  >
                    <option value="">Select a subject</option>
                    <option value="Voting Issue">Voting Issue</option>
                    <option value="Aadhaar Verification Problem">Aadhaar Verification Problem</option>
                    <option value="OTP Not Received">OTP Not Received</option>
                    <option value="Face Scan Problem">Face Scan Problem</option>
                    <option value="Candidate Information">Candidate Information</option>
                    <option value="Technical Issue">Technical Issue</option>
                    <option value="General Query">General Query</option>
                    <option value="Other">Other</option>
                  </select>
                </div>

                <div style={styles.fieldGroup}>
                  <label style={styles.label}>Message</label>
                  <textarea
                    style={styles.textarea}
                    placeholder="Describe your complaint or query in detail..."
                    value={message}
                    onChange={e => setMessage(e.target.value)}
                    rows={5}
                  />
                </div>

                {error && <div style={styles.errorBox}>⚠️ {error}</div>}

                <button style={styles.btn} onClick={handleSubmit} disabled={loading}>
                  {loading ? '⏳ Submitting...' : '📝 Submit Complaint'}
                </button>
              </div>
            )}
          </div>
        )}

        {/* Status Tab */}
        {activeTab === 'status' && (
          <div style={styles.card}>
            <h3 style={styles.cardTitle}>Check Complaint Status</h3>
            <p style={styles.cardSubtitle}>
              Enter your complaint ID to see the current status and admin reply
            </p>

            <div style={styles.fieldGroup}>
              <label style={styles.label}>Complaint ID</label>
              <div style={styles.searchRow}>
                <input
                  style={styles.searchInput}
                  type="text"
                  placeholder="e.g. CMP123456"
                  value={checkId}
                  onChange={e => setCheckId(e.target.value.toUpperCase())}
                />
                <button style={styles.searchBtn} onClick={handleCheckStatus} disabled={checkLoading}>
                  {checkLoading ? '⏳' : '🔍 Check'}
                </button>
              </div>
            </div>

            {checkError && <div style={styles.errorBox}>⚠️ {checkError}</div>}

            {complaintData && (
              <div style={styles.statusCard}>
                <div style={styles.statusHeader}>
                  <div>
                    <p style={styles.statusId}>{complaintData.complaint_id}</p>
                    <p style={styles.statusSubject}>{complaintData.subject}</p>
                  </div>
                  <span style={{
                    ...styles.statusBadge,
                    background: getStatusColor(complaintData.status) + '22',
                    color: getStatusColor(complaintData.status),
                    border: `1px solid ${getStatusColor(complaintData.status)}`,
                  }}>
                    {complaintData.status}
                  </span>
                </div>

                <div style={styles.statusDivider} />

                <div style={styles.statusSection}>
                  <p style={styles.statusSectionLabel}>Your Message</p>
                  <p style={styles.statusSectionText}>{complaintData.message}</p>
                </div>

                {complaintData.admin_reply && (
                  <div style={styles.replyBox}>
                    <p style={styles.replyLabel}>🛡️ Admin Reply</p>
                    <p style={styles.replyText}>{complaintData.admin_reply}</p>
                  </div>
                )}

                <p style={styles.statusDate}>
                  Submitted on {new Date(complaintData.created_at).toLocaleString()}
                </p>
              </div>
            )}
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
  tabs: {
    display: 'flex',
    gap: '12px',
    marginBottom: '24px',
  },
  tab: {
    flex: 1,
    padding: '12px',
    borderRadius: '8px',
    fontSize: '14px',
    fontWeight: '600',
    cursor: 'pointer',
    fontFamily: "'Segoe UI', sans-serif",
  },
  card: {
    background: '#16213e',
    border: '1px solid #2a2a4a',
    borderRadius: '16px',
    padding: '32px',
  },
  cardTitle: {
    fontSize: '20px',
    fontWeight: '700',
    color: '#ffffff',
    margin: '0 0 8px',
  },
  cardSubtitle: {
    color: '#555',
    fontSize: '14px',
    margin: '0 0 24px',
    lineHeight: '1.6',
  },
  voterInfo: {
    display: 'flex',
    alignItems: 'center',
    gap: '12px',
    background: '#1a1a2e',
    border: '1px solid #2a2a4a',
    borderRadius: '10px',
    padding: '16px',
    marginBottom: '24px',
  },
  voterAvatar: {
    width: '42px',
    height: '42px',
    background: '#7F77DD',
    borderRadius: '50%',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    fontSize: '18px',
    fontWeight: '700',
    color: 'white',
    flexShrink: 0,
  },
  voterName: {
    color: '#ffffff',
    fontSize: '15px',
    fontWeight: '600',
    margin: '0 0 4px',
  },
  voterEmail: {
    color: '#555',
    fontSize: '13px',
    margin: 0,
  },
  fieldGroup: {
    marginBottom: '20px',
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
  select: {
    width: '100%',
    padding: '13px 16px',
    background: '#1a1a2e',
    border: '1px solid #2a2a4a',
    borderRadius: '8px',
    color: '#ffffff',
    fontSize: '15px',
    boxSizing: 'border-box',
    outline: 'none',
    fontFamily: "'Segoe UI', sans-serif",
  },
  textarea: {
    width: '100%',
    padding: '13px 16px',
    background: '#1a1a2e',
    border: '1px solid #2a2a4a',
    borderRadius: '8px',
    color: '#ffffff',
    fontSize: '15px',
    boxSizing: 'border-box',
    outline: 'none',
    fontFamily: "'Segoe UI', sans-serif",
    resize: 'vertical',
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
    marginBottom: '10px',
    fontFamily: "'Segoe UI', sans-serif",
  },
  btnOutline: {
    width: '100%',
    padding: '13px',
    background: 'transparent',
    color: '#555',
    border: '1px solid #2a2a4a',
    borderRadius: '8px',
    fontSize: '15px',
    cursor: 'pointer',
    fontFamily: "'Segoe UI', sans-serif",
  },
  successBox: {
    textAlign: 'center',
  },
  successCircle: {
    width: '70px',
    height: '70px',
    background: '#1D9E75',
    borderRadius: '50%',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    fontSize: '32px',
    margin: '0 auto 20px',
    color: 'white',
  },
  successTitle: {
    fontSize: '24px',
    fontWeight: '700',
    color: '#ffffff',
    margin: '0 0 10px',
  },
  successText: {
    color: '#555',
    fontSize: '14px',
    margin: '0 0 24px',
    lineHeight: '1.6',
  },
  complaintIdBox: {
    background: '#1a1a2e',
    border: '1px solid #2a2a4a',
    borderLeft: '4px solid #7F77DD',
    borderRadius: '8px',
    padding: '20px',
    marginBottom: '24px',
    textAlign: 'left',
  },
  complaintIdLabel: {
    color: '#555',
    fontSize: '11px',
    textTransform: 'uppercase',
    letterSpacing: '1px',
    margin: '0 0 6px',
  },
  complaintIdValue: {
    color: '#AFA9EC',
    fontSize: '24px',
    fontWeight: '700',
    letterSpacing: '2px',
    margin: '0 0 6px',
    fontFamily: 'monospace',
  },
  complaintIdNote: {
    color: '#444',
    fontSize: '12px',
    margin: 0,
  },
  searchRow: {
    display: 'flex',
    gap: '10px',
  },
  searchInput: {
    flex: 1,
    padding: '13px 16px',
    background: '#1a1a2e',
    border: '1px solid #2a2a4a',
    borderRadius: '8px',
    color: '#ffffff',
    fontSize: '15px',
    outline: 'none',
    fontFamily: "'Segoe UI', sans-serif",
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
  statusCard: {
    background: '#1a1a2e',
    border: '1px solid #2a2a4a',
    borderRadius: '12px',
    padding: '20px',
    marginTop: '20px',
  },
  statusHeader: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: '16px',
  },
  statusId: {
    color: '#AFA9EC',
    fontSize: '13px',
    fontFamily: 'monospace',
    margin: '0 0 4px',
  },
  statusSubject: {
    color: '#ffffff',
    fontSize: '16px',
    fontWeight: '600',
    margin: 0,
  },
  statusBadge: {
    padding: '6px 14px',
    borderRadius: '20px',
    fontSize: '12px',
    fontWeight: '700',
    whiteSpace: 'nowrap',
  },
  statusDivider: {
    height: '1px',
    background: '#2a2a4a',
    marginBottom: '16px',
  },
  statusSection: {
    marginBottom: '16px',
  },
  statusSectionLabel: {
    color: '#555',
    fontSize: '11px',
    textTransform: 'uppercase',
    letterSpacing: '1px',
    margin: '0 0 8px',
  },
  statusSectionText: {
    color: '#888',
    fontSize: '14px',
    lineHeight: '1.6',
    margin: 0,
  },
  replyBox: {
    background: '#0f2a1a',
    border: '1px solid #1D9E75',
    borderRadius: '8px',
    padding: '16px',
    marginBottom: '16px',
  },
  replyLabel: {
    color: '#5DCAA5',
    fontSize: '12px',
    fontWeight: '600',
    margin: '0 0 8px',
  },
  replyText: {
    color: '#aaa',
    fontSize: '14px',
    lineHeight: '1.6',
    margin: 0,
  },
  statusDate: {
    color: '#444',
    fontSize: '12px',
    margin: 0,
  },
};

export default ComplaintPage;