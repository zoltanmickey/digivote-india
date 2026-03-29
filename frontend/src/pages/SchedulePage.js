import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';

const API = 'https://digivote-backend-dnfq.onrender.com/api';

function SchedulePage() {
  const navigate = useNavigate();
  const [schedule, setSchedule] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchSchedule();
  }, []);

  const fetchSchedule = async () => {
    setLoading(true);
    try {
      const res = await axios.get(`${API}/schedule/all`);
      setSchedule(res.data);
    } catch (err) {
      console.error(err);
    }
    setLoading(false);
  };

  const getStatusStyle = (status) => {
    if (status === 'completed') return { color: '#5DCAA5', background: '#0f2a1a', border: '1px solid #1D9E75', label: '✓ Completed' };
    if (status === 'ongoing') return { color: '#BA7517', background: '#1a1500', border: '1px solid #3a3000', label: '⏳ Ongoing' };
    return { color: '#AFA9EC', background: '#1a1a2e', border: '1px solid #2a2a4a', label: '📅 Upcoming' };
  };

  const phases = [...new Set(schedule.map(s => s.phase))];

  return (
    <div style={styles.container}>

      {/* Header */}
      <div style={styles.header}>
        <span style={styles.headerLogo} onClick={() => navigate('/home')}>
          🗳️ DigiVote India
        </span>
        <span style={styles.headerTitle}>Election Schedule</span>
        <button style={styles.backBtn} onClick={() => navigate('/home')}>
          ← Back to Home
        </button>
      </div>

      <div style={styles.content}>

        {/* Page Title */}
        <div style={styles.pageHeader}>
          <h1 style={styles.pageTitle}>📅 Election Schedule</h1>
          <p style={styles.pageSubtitle}>
            Lok Sabha General Election 2026 — Complete phase-wise schedule
          </p>
        </div>

        {/* Legend */}
        <div style={styles.legend}>
          {[
            { color: '#5DCAA5', border: '1px solid #1D9E75', label: 'Completed' },
            { color: '#BA7517', border: '1px solid #3a3000', label: 'Ongoing' },
            { color: '#AFA9EC', border: '1px solid #2a2a4a', label: 'Upcoming' },
          ].map((l, i) => (
            <div key={i} style={styles.legendItem}>
              <div style={{
                width: '10px',
                height: '10px',
                borderRadius: '50%',
                background: l.color,
              }} />
              <span style={styles.legendText}>{l.label}</span>
            </div>
          ))}
        </div>

        {/* Schedule by Phase */}
        {loading ? (
          <div style={styles.loadingBox}>
            <p style={styles.loadingText}>Loading schedule...</p>
          </div>
        ) : (
          phases.map((phase, pi) => (
            <div key={pi} style={styles.phaseSection}>
              <div style={styles.phaseHeader}>
                <div style={styles.phaseDot} />
                <h2 style={styles.phaseTitle}>{phase}</h2>
              </div>
              <div style={styles.eventList}>
                {schedule
                  .filter(s => s.phase === phase)
                  .map((event, ei) => {
                    const statusStyle = getStatusStyle(event.status);
                    return (
                      <div key={ei} style={{
                        ...styles.eventCard,
                        borderLeft: `4px solid ${statusStyle.color}`,
                        opacity: event.status === 'completed' ? 0.7 : 1,
                      }}>
                        <div style={styles.eventTop}>
                          <div style={styles.eventLeft}>
                            <p style={styles.eventTitle}>{event.title}</p>
                            {event.description && (
                              <p style={styles.eventDesc}>{event.description}</p>
                            )}
                          </div>
                          <span style={{
                            ...styles.statusBadge,
                            color: statusStyle.color,
                            background: statusStyle.background,
                            border: statusStyle.border,
                          }}>
                            {statusStyle.label}
                          </span>
                        </div>
                        <div style={styles.eventMeta}>
                          <span style={styles.eventDate}>
                            📅 {new Date(event.event_date).toLocaleDateString('en-IN', {
                              weekday: 'long',
                              day: 'numeric',
                              month: 'long',
                              year: 'numeric',
                            })}
                          </span>
                          {event.event_time && (
                            <span style={styles.eventTime}>
                              🕐 {event.event_time}
                            </span>
                          )}
                        </div>
                      </div>
                    );
                  })}
              </div>
            </div>
          ))
        )}

        {/* Refresh Button */}
        <button style={styles.refreshBtn} onClick={fetchSchedule}>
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
    maxWidth: '750px',
    margin: '0 auto',
    padding: '40px 20px',
  },
  pageHeader: {
    textAlign: 'center',
    marginBottom: '24px',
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
  legend: {
    display: 'flex',
    gap: '20px',
    justifyContent: 'center',
    marginBottom: '32px',
    flexWrap: 'wrap',
  },
  legendItem: {
    display: 'flex',
    alignItems: 'center',
    gap: '8px',
  },
  legendText: {
    color: '#555',
    fontSize: '13px',
  },
  loadingBox: {
    textAlign: 'center',
    padding: '60px',
  },
  loadingText: {
    color: '#555',
    fontSize: '16px',
  },
  phaseSection: {
    marginBottom: '32px',
  },
  phaseHeader: {
    display: 'flex',
    alignItems: 'center',
    gap: '12px',
    marginBottom: '16px',
  },
  phaseDot: {
    width: '12px',
    height: '12px',
    background: '#7F77DD',
    borderRadius: '50%',
    flexShrink: 0,
  },
  phaseTitle: {
    fontSize: '18px',
    fontWeight: '700',
    color: '#AFA9EC',
    margin: 0,
  },
  eventList: {
    display: 'flex',
    flexDirection: 'column',
    gap: '12px',
    paddingLeft: '24px',
  },
  eventCard: {
    background: '#16213e',
    borderRadius: '10px',
    padding: '16px 20px',
    border: '1px solid #2a2a4a',
  },
  eventTop: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: '10px',
    gap: '12px',
  },
  eventLeft: {
    flex: 1,
  },
  eventTitle: {
    color: '#ffffff',
    fontSize: '15px',
    fontWeight: '600',
    margin: '0 0 4px',
  },
  eventDesc: {
    color: '#555',
    fontSize: '13px',
    lineHeight: '1.5',
    margin: 0,
  },
  statusBadge: {
    padding: '4px 12px',
    borderRadius: '20px',
    fontSize: '11px',
    fontWeight: '700',
    whiteSpace: 'nowrap',
    flexShrink: 0,
  },
  eventMeta: {
    display: 'flex',
    gap: '20px',
    flexWrap: 'wrap',
  },
  eventDate: {
    color: '#666',
    fontSize: '12px',
  },
  eventTime: {
    color: '#666',
    fontSize: '12px',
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
    marginTop: '20px',
  },
};

export default SchedulePage;