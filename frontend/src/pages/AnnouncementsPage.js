import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';

const API = 'https://digivote-backend-dnfq.onrender.com/api';

function AnnouncementsPage() {
  const navigate = useNavigate();
  const [announcements, setAnnouncements] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchAnnouncements();
  }, []);

  const fetchAnnouncements = async () => {
    setLoading(true);
    try {
      const res = await axios.get(`${API}/announcements/all`);
      setAnnouncements(res.data);
    } catch (err) {
      console.error(err);
    }
    setLoading(false);
  };

  const getTypeStyle = (type) => {
    if (type === 'urgent') return { color: '#ff6b6b', border: '1px solid #5a2020', background: '#2a1a1a', icon: '🚨' };
    if (type === 'success') return { color: '#5DCAA5', border: '1px solid #1D9E75', background: '#0f2a1a', icon: '✅' };
    if (type === 'warning') return { color: '#BA7517', border: '1px solid #3a3000', background: '#1a1500', icon: '⚠️' };
    return { color: '#AFA9EC', border: '1px solid #2a2a4a', background: '#16213e', icon: '📢' };
  };

  return (
    <div style={styles.container}>

      {/* Header */}
      <div style={styles.header}>
        <span style={styles.headerLogo} onClick={() => navigate('/home')}>
          🗳️ DigiVote India
        </span>
        <span style={styles.headerTitle}>Announcements</span>
        <button style={styles.backBtn} onClick={() => navigate('/home')}>
          ← Back to Home
        </button>
      </div>

      <div style={styles.content}>

        {/* Page Title */}
        <div style={styles.pageHeader}>
          <h1 style={styles.pageTitle}>📢 Announcements</h1>
          <p style={styles.pageSubtitle}>
            Official notices and updates from the Election Commission
          </p>
        </div>

        {/* Announcements List */}
        {loading ? (
          <div style={styles.loadingBox}>
            <p style={styles.loadingText}>Loading announcements...</p>
          </div>
        ) : announcements.length === 0 ? (
          <div style={styles.emptyBox}>
            <p style={styles.emptyIcon}>📭</p>
            <p style={styles.emptyTitle}>No Announcements Yet</p>
            <p style={styles.emptyText}>
              Check back later for updates from the Election Commission
            </p>
          </div>
        ) : (
          <div style={styles.list}>
            {announcements.map((a, i) => {
              const typeStyle = getTypeStyle(a.type);
              return (
                <div key={i} style={{
                  ...styles.card,
                  border: typeStyle.border,
                  background: typeStyle.background,
                }}>
                  <div style={styles.cardTop}>
                    <div style={styles.cardLeft}>
                      <span style={styles.cardIcon}>{typeStyle.icon}</span>
                      <div>
                        <p style={{
                          ...styles.cardTitle,
                          color: typeStyle.color,
                        }}>
                          {a.title}
                        </p>
                        <p style={styles.cardMeta}>
                          Posted by {a.created_by} · {new Date(a.created_at).toLocaleString('en-IN')}
                        </p>
                      </div>
                    </div>
                    <span style={{
                      ...styles.typeBadge,
                      color: typeStyle.color,
                      border: typeStyle.border,
                    }}>
                      {a.type.charAt(0).toUpperCase() + a.type.slice(1)}
                    </span>
                  </div>
                  <div style={styles.cardDivider} />
                  <p style={styles.cardMessage}>{a.message}</p>
                </div>
              );
            })}
          </div>
        )}

        {/* Refresh Button */}
        <button style={styles.refreshBtn} onClick={fetchAnnouncements}>
          🔄 Refresh
        </button>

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
    maxWidth: '700px',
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
  loadingBox: {
    textAlign: 'center',
    padding: '60px',
  },
  loadingText: {
    color: '#555',
    fontSize: '16px',
  },
  emptyBox: {
    textAlign: 'center',
    padding: '60px',
    background: '#16213e',
    border: '1px solid #2a2a4a',
    borderRadius: '16px',
  },
  emptyIcon: {
    fontSize: '48px',
    marginBottom: '16px',
  },
  emptyTitle: {
    color: '#ffffff',
    fontSize: '20px',
    fontWeight: '600',
    margin: '0 0 8px',
  },
  emptyText: {
    color: '#555',
    fontSize: '14px',
    margin: 0,
    lineHeight: '1.6',
  },
  list: {
    display: 'flex',
    flexDirection: 'column',
    gap: '16px',
    marginBottom: '24px',
  },
  card: {
    borderRadius: '12px',
    padding: '20px 24px',
  },
  cardTop: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: '12px',
  },
  cardLeft: {
    display: 'flex',
    alignItems: 'flex-start',
    gap: '12px',
  },
  cardIcon: {
    fontSize: '24px',
    marginTop: '2px',
  },
  cardTitle: {
    fontSize: '17px',
    fontWeight: '700',
    margin: '0 0 4px',
  },
  cardMeta: {
    color: '#555',
    fontSize: '12px',
    margin: 0,
  },
  typeBadge: {
    padding: '4px 12px',
    borderRadius: '20px',
    fontSize: '11px',
    fontWeight: '700',
    whiteSpace: 'nowrap',
  },
  cardDivider: {
    height: '1px',
    background: '#2a2a4a',
    marginBottom: '12px',
  },
  cardMessage: {
    color: '#888',
    fontSize: '14px',
    lineHeight: '1.7',
    margin: 0,
  },
  refreshBtn: {
    width: '100%',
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

export default AnnouncementsPage;