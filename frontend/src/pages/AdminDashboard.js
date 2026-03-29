import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';

const API = 'https://digivote-backend-dnfq.onrender.com/api';

function ComplaintItem({ complaint, onUpdate }) {
  const [status, setStatus] = useState(complaint.status);
  const [reply, setReply] = useState(complaint.admin_reply || '');
  const [editing, setEditing] = useState(false);

  const getStatusColor = (s) => {
    if (s === 'Resolved') return '#1D9E75';
    if (s === 'Under Review') return '#BA7517';
    return '#7F77DD';
  };

  return (
    <div style={cStyles.card}>
      <div style={cStyles.header}>
        <div>
          <p style={cStyles.id}>{complaint.complaint_id}</p>
          <p style={cStyles.subject}>{complaint.subject}</p>
          <p style={cStyles.meta}>{complaint.user_name} · {complaint.user_email}</p>
        </div>
        <span style={{
          ...cStyles.badge,
          background: getStatusColor(status) + '22',
          color: getStatusColor(status),
          border: `1px solid ${getStatusColor(status)}`,
        }}>
          {status}
        </span>
      </div>
      <div style={cStyles.divider} />
      <p style={cStyles.messageLabel}>Message</p>
      <p style={cStyles.messageText}>{complaint.message}</p>
      {complaint.admin_reply && !editing && (
        <div style={cStyles.replyBox}>
          <p style={cStyles.replyLabel}>Your Reply</p>
          <p style={cStyles.replyText}>{complaint.admin_reply}</p>
        </div>
      )}
      {editing && (
        <div style={cStyles.editBox}>
          <select
            style={cStyles.select}
            value={status}
            onChange={e => setStatus(e.target.value)}
          >
            <option value="Pending">Pending</option>
            <option value="Under Review">Under Review</option>
            <option value="Resolved">Resolved</option>
          </select>
          <textarea
            style={cStyles.textarea}
            placeholder="Write your reply..."
            value={reply}
            onChange={e => setReply(e.target.value)}
            rows={3}
          />
          <div style={cStyles.btnRow}>
            <button style={cStyles.saveBtn} onClick={() => {
              onUpdate(complaint.complaint_id, status, reply);
              setEditing(false);
            }}>
              Save
            </button>
            <button style={cStyles.cancelBtn} onClick={() => setEditing(false)}>
              Cancel
            </button>
          </div>
        </div>
      )}
      {!editing && (
        <button style={cStyles.replyBtn} onClick={() => setEditing(true)}>
          ✏️ {complaint.admin_reply ? 'Edit Reply' : 'Reply'}
        </button>
      )}
      <p style={cStyles.date}>
        {new Date(complaint.created_at).toLocaleString()}
      </p>
    </div>
  );
}

const cStyles = {
  card: {
    background: '#16213e',
    border: '1px solid #2a2a4a',
    borderRadius: '12px',
    padding: '20px',
    marginBottom: '16px',
  },
  header: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: '12px',
  },
  id: {
    color: '#AFA9EC',
    fontSize: '12px',
    fontFamily: 'monospace',
    margin: '0 0 4px',
  },
  subject: {
    color: '#ffffff',
    fontSize: '16px',
    fontWeight: '600',
    margin: '0 0 4px',
  },
  meta: {
    color: '#555',
    fontSize: '12px',
    margin: 0,
  },
  badge: {
    padding: '4px 12px',
    borderRadius: '20px',
    fontSize: '12px',
    fontWeight: '700',
    whiteSpace: 'nowrap',
  },
  divider: {
    height: '1px',
    background: '#2a2a4a',
    margin: '12px 0',
  },
  messageLabel: {
    color: '#555',
    fontSize: '11px',
    textTransform: 'uppercase',
    letterSpacing: '1px',
    margin: '0 0 6px',
  },
  messageText: {
    color: '#888',
    fontSize: '14px',
    lineHeight: '1.6',
    margin: '0 0 12px',
  },
  replyBox: {
    background: '#0f2a1a',
    border: '1px solid #1D9E75',
    borderRadius: '8px',
    padding: '12px',
    marginBottom: '12px',
  },
  replyLabel: {
    color: '#5DCAA5',
    fontSize: '11px',
    margin: '0 0 6px',
  },
  replyText: {
    color: '#aaa',
    fontSize: '13px',
    margin: 0,
  },
  editBox: {
    background: '#1a1a2e',
    border: '1px solid #2a2a4a',
    borderRadius: '8px',
    padding: '16px',
    marginBottom: '12px',
  },
  select: {
    width: '100%',
    padding: '10px',
    background: '#16213e',
    border: '1px solid #2a2a4a',
    borderRadius: '6px',
    color: '#ffffff',
    fontSize: '14px',
    marginBottom: '10px',
    fontFamily: "'Segoe UI', sans-serif",
  },
  textarea: {
    width: '100%',
    padding: '10px',
    background: '#16213e',
    border: '1px solid #2a2a4a',
    borderRadius: '6px',
    color: '#ffffff',
    fontSize: '14px',
    marginBottom: '10px',
    fontFamily: "'Segoe UI', sans-serif",
    resize: 'vertical',
    boxSizing: 'border-box',
  },
  btnRow: {
    display: 'flex',
    gap: '8px',
  },
  saveBtn: {
    padding: '8px 20px',
    background: '#7F77DD',
    color: 'white',
    border: 'none',
    borderRadius: '6px',
    fontSize: '13px',
    cursor: 'pointer',
    fontFamily: "'Segoe UI', sans-serif",
  },
  cancelBtn: {
    padding: '8px 20px',
    background: 'transparent',
    color: '#555',
    border: '1px solid #2a2a4a',
    borderRadius: '6px',
    fontSize: '13px',
    cursor: 'pointer',
    fontFamily: "'Segoe UI', sans-serif",
  },
  replyBtn: {
    padding: '8px 16px',
    background: 'transparent',
    color: '#AFA9EC',
    border: '1px solid #7F77DD',
    borderRadius: '6px',
    fontSize: '13px',
    cursor: 'pointer',
    fontFamily: "'Segoe UI', sans-serif",
    marginBottom: '8px',
  },
  date: {
    color: '#444',
    fontSize: '11px',
    margin: '8px 0 0',
  },
};

function AdminDashboard() {
  const navigate = useNavigate();
  const [stats, setStats] = useState(null);
  const [voters, setVoters] = useState([]);
  const [logs, setLogs] = useState([]);
  const [complaints, setComplaints] = useState([]);
  const [announcements, setAnnouncements] = useState([]);
  const [newTitle, setNewTitle] = useState('');
  const [newMessage, setNewMessage] = useState('');
  const [newType, setNewType] = useState('info');
  const [announcementLoading, setAnnouncementLoading] = useState(false);
  const [scheduleEvents, setScheduleEvents] = useState([]);
  const [newEventTitle, setNewEventTitle] = useState('');
  const [newEventDesc, setNewEventDesc] = useState('');
  const [newEventDate, setNewEventDate] = useState('');
  const [newEventTime, setNewEventTime] = useState('');
  const [newEventPhase, setNewEventPhase] = useState('');
  const [scheduleLoading, setScheduleLoading] = useState(false);
  const [activeTab, setActiveTab] = useState('stats');
  const [loading, setLoading] = useState(false);
  const token = localStorage.getItem('adminToken');
  const username = localStorage.getItem('adminUsername');

  useEffect(() => {
    if (!token) { navigate('/admin'); return; }
    fetchStats();
  }, []);

  const fetchStats = async () => {
    try {
      const res = await axios.get(`${API}/admin/stats`, {
        headers: { authorization: token }
      });
      setStats(res.data);
    } catch (err) { navigate('/admin'); }
  };

  const fetchVoters = async () => {
    try {
      const res = await axios.get(`${API}/admin/voters`, {
        headers: { authorization: token }
      });
      setVoters(res.data);
    } catch (err) { console.error(err); }
  };

  const fetchLogs = async () => {
    try {
      const res = await axios.get(`${API}/admin/logs`, {
        headers: { authorization: token }
      });
      setLogs(res.data);
    } catch (err) { console.error(err); }
  };

  const fetchComplaints = async () => {
    try {
      const res = await axios.get(`${API}/complaints/all`, {
        headers: { authorization: token }
      });
      setComplaints(res.data);
    } catch (err) { console.error(err); }
  };

  const fetchAnnouncements = async () => {
    try {
      const res = await axios.get(`${API}/announcements/all`);
      setAnnouncements(res.data);
    } catch (err) { console.error(err); }
  };

const handleCreateAnnouncement = async () => {
    if (!newTitle || !newMessage) return;
    setAnnouncementLoading(true);
    try {
      await axios.post(`${API}/announcements/create`,
        { title: newTitle, message: newMessage, type: newType },
        { headers: { authorization: token } }
      );
      setNewTitle('');
      setNewMessage('');
      setNewType('info');
      fetchAnnouncements();
    } catch (err) { console.error(err); }
    setAnnouncementLoading(false);
  };

const handleDeleteAnnouncement = async (id) => {
    if (!window.confirm('Delete this announcement?')) return;
    try {
      await axios.delete(`${API}/announcements/delete/${id}`, {
        headers: { authorization: token }
      });
      fetchAnnouncements();
    } catch (err) { console.error(err); }
  };

  const fetchSchedule = async () => {
    try {
      const res = await axios.get(`${API}/schedule/all`);
      setScheduleEvents(res.data);
    } catch (err) { console.error(err); }
  };

const handleCreateEvent = async () => {
    if (!newEventTitle || !newEventDate) return;
    setScheduleLoading(true);
    try {
      await axios.post(`${API}/schedule/create`,
        {
          title: newEventTitle,
          description: newEventDesc,
          event_date: newEventDate,
          event_time: newEventTime,
          phase: newEventPhase,
          status: 'upcoming'
        },
        { headers: { authorization: token } }
      );
      setNewEventTitle('');
      setNewEventDesc('');
      setNewEventDate('');
      setNewEventTime('');
      setNewEventPhase('');
      fetchSchedule();
    } catch (err) { console.error(err); }
    setScheduleLoading(false);
  };

const handleDeleteEvent = async (id) => {
    if (!window.confirm('Delete this event?')) return;
    try {
      await axios.delete(`${API}/schedule/delete/${id}`, {
        headers: { authorization: token }
      });
      fetchSchedule();
    } catch (err) { console.error(err); }
  };

const handleUpdateEventStatus = async (id, status) => {
    try {
      await axios.put(`${API}/schedule/update/${id}`,
        { status },
        { headers: { authorization: token } }
      );
      fetchSchedule();
    } catch (err) { console.error(err); }
  };

  const handleUpdateComplaint = async (complaint_id, status, admin_reply) => {
    try {
      await axios.put(`${API}/complaints/update/${complaint_id}`,
        { status, admin_reply },
        { headers: { authorization: token } }
      );
      fetchComplaints();
    } catch (err) { console.error(err); }
  };

  const handleReset = async () => {
    if (!window.confirm('Are you sure you want to reset all votes? This cannot be undone.')) return;
    setLoading(true);
    try {
      await axios.post(`${API}/admin/reset`, {}, {
        headers: { authorization: token }
      });
      alert('Election reset successfully!');
      fetchStats();
    } catch (err) { alert('Failed to reset'); }
    setLoading(false);
  };

  const handleLogout = () => {
    localStorage.removeItem('adminToken');
    localStorage.removeItem('adminUsername');
    navigate('/admin');
  };

  const handleTabChange = (tab) => {
    setActiveTab(tab);
    if (tab === 'voters') fetchVoters();
    if (tab === 'logs') fetchLogs();
    if (tab === 'complaints') fetchComplaints();
    if (tab === 'announcements') fetchAnnouncements();
    if (tab === 'schedule') fetchSchedule();
  };

  const turnout = stats
    ? Math.round((stats.total_voted / stats.total_voters) * 100) || 0
    : 0;

  return (
    <div style={styles.container}>

      {/* Sidebar */}
      <div style={styles.sidebar}>
        <div style={styles.sidebarTop}>
          <span style={styles.sidebarLogo}>🗳️ DigiVote</span>
          <p style={styles.sidebarSub}>Admin Portal</p>
        </div>

        <div style={styles.sidebarMenu}>
          {[
            { id: 'stats', icon: '📊', label: 'Dashboard' },
            { id: 'voters', icon: '👥', label: 'Voters' },
            { id: 'logs', icon: '📋', label: 'Vote Logs' },
            { id: 'complaints', icon: '📝', label: 'Complaints' },
            { id: 'announcements', icon: '📢', label: 'Announcements' },
            { id: 'schedule', icon: '📅', label: 'Schedule' },
          ].map(item => (
            <div
              key={item.id}
              style={{
                ...styles.sidebarItem,
                background: activeTab === item.id ? '#2a2a4a' : 'transparent',
                borderLeft: activeTab === item.id
                  ? '3px solid #7F77DD'
                  : '3px solid transparent',
              }}
              onClick={() => handleTabChange(item.id)}
            >
              <span style={styles.sidebarItemIcon}>{item.icon}</span>
              <span style={{
                ...styles.sidebarItemLabel,
                color: activeTab === item.id ? '#AFA9EC' : '#555',
              }}>
                {item.label}
              </span>
            </div>
          ))}
        </div>

        <div style={styles.sidebarBottom}>
          <div style={styles.adminInfo}>
            <div style={styles.adminAvatar}>
              {username?.charAt(0).toUpperCase()}
            </div>
            <div>
              <p style={styles.adminName}>{username}</p>
              <p style={styles.adminRole}>Election Official</p>
            </div>
          </div>
          <button style={styles.logoutBtn} onClick={handleLogout}>
            Logout
          </button>
        </div>
      </div>

      {/* Main Content */}
      <div style={styles.main}>

        {/* Top Bar */}
        <div style={styles.topBar}>
          <div>
            <h1 style={styles.pageTitle}>
              {activeTab === 'stats' ? '📊 Dashboard' :
               activeTab === 'voters' ? '👥 Voter Registry' :
               activeTab === 'logs' ? '📋 Vote Logs' : '📝 Complaints'}
            </h1>
            <p style={styles.pageSubtitle}>
              {activeTab === 'stats' ? 'Real-time election overview' :
               activeTab === 'voters' ? 'All registered voters and their status' :
               activeTab === 'logs' ? 'Complete audit trail of all votes cast' :
               'Manage voter complaints and queries'}
            </p>
          </div>
          <div style={styles.topBarRight}>
            <button style={styles.resultsBtn} onClick={() => navigate('/results')}>
              📊 Live Results
            </button>
          </div>
        </div>

        {/* Dashboard Tab */}
        {activeTab === 'stats' && stats && (
          <div style={styles.tabContent}>
            <div style={styles.statsGrid}>
              {[
                { label: 'Total Voters', value: stats.total_voters, icon: '👥', color: '#7F77DD' },
                { label: 'Votes Cast', value: stats.total_voted, icon: '🗳️', color: '#1D9E75' },
                { label: 'Voter Turnout', value: `${turnout}%`, icon: '📈', color: '#D85A30' },
                { label: 'Candidates', value: stats.total_candidates, icon: '🏅', color: '#BA7517' },
              ].map((s, i) => (
                <div key={i} style={styles.statCard}>
                  <div style={styles.statCardTop}>
                    <span style={styles.statCardIcon}>{s.icon}</span>
                    <span style={{...styles.statCardLabel, color: s.color}}>{s.label}</span>
                  </div>
                  <p style={{...styles.statCardValue, color: s.color}}>{s.value}</p>
                </div>
              ))}
            </div>

            <div style={styles.turnoutCard}>
              <div style={styles.turnoutHeader}>
                <p style={styles.turnoutLabel}>Overall Voter Turnout</p>
                <p style={styles.turnoutPercent}>{turnout}%</p>
              </div>
              <div style={styles.turnoutBg}>
                <div style={{ ...styles.turnoutFill, width: `${turnout}%` }} />
              </div>
              <p style={styles.turnoutNote}>
                {stats.total_voted} out of {stats.total_voters} registered voters have cast their vote
              </p>
            </div>

            <div style={styles.controlsCard}>
              <h3 style={styles.controlsTitle}>Election Controls</h3>
              <p style={styles.controlsText}>
                Use these controls to manage the election. Reset will clear all votes and allow voters to vote again.
              </p>
              <div style={styles.controlsRow}>
                <button style={styles.viewBtn} onClick={() => navigate('/results')}>
                  📊 View Live Results
                </button>
                <button style={styles.resetBtn} onClick={handleReset} disabled={loading}>
                  {loading ? '⏳ Resetting...' : '🔄 Reset Election'}
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Voters Tab */}
        {activeTab === 'voters' && (
          <div style={styles.tabContent}>
            <div style={styles.tableCard}>
              <div style={styles.tableHeader}>
                <p style={styles.tableTitle}>Registered Voters</p>
                <p style={styles.tableCount}>{voters.length} total</p>
              </div>
              <div style={styles.tableWrapper}>
                <table style={styles.table}>
                  <thead>
                    <tr>
                      <th style={styles.th}>#</th>
                      <th style={styles.th}>Name</th>
                      <th style={styles.th}>Aadhaar</th>
                      <th style={styles.th}>EPIC No</th>
                      <th style={styles.th}>Constituency</th>
                      <th style={styles.th}>Status</th>
                    </tr>
                  </thead>
                  <tbody>
                    {voters.map((v, i) => (
                      <tr key={i} style={styles.tr}>
                        <td style={styles.td}>{i + 1}</td>
                        <td style={styles.td}>
                          <div style={styles.voterCell}>
                            <div style={styles.voterCellAvatar}>
                              {v.name.charAt(0)}
                            </div>
                            {v.name}
                          </div>
                        </td>
                        <td style={{...styles.td, fontFamily: 'monospace', color: '#555'}}>
                          {v.aadhaar_no.slice(0,4) + ' **** ' + v.aadhaar_no.slice(8)}
                        </td>
                        <td style={{...styles.td, fontFamily: 'monospace'}}>{v.epic_no}</td>
                        <td style={styles.td}>{v.constituency}</td>
                        <td style={styles.td}>
                          <span style={{
                            ...styles.badge,
                            background: v.has_voted ? '#0f2a1a' : '#1a1500',
                            color: v.has_voted ? '#5DCAA5' : '#BA7517',
                            border: v.has_voted ? '1px solid #1D9E75' : '1px solid #3a3000',
                          }}>
                            {v.has_voted ? '✓ Voted' : '⏳ Pending'}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {/* Logs Tab */}
        {activeTab === 'logs' && (
          <div style={styles.tabContent}>
            <div style={styles.tableCard}>
              <div style={styles.tableHeader}>
                <p style={styles.tableTitle}>Vote Audit Log</p>
                <p style={styles.tableCount}>{logs.length} votes recorded</p>
              </div>
              {logs.length === 0 ? (
                <div style={styles.emptyBox}>
                  <p style={styles.emptyIcon}>📋</p>
                  <p style={styles.emptyText}>No votes have been cast yet</p>
                </div>
              ) : (
                <div style={styles.tableWrapper}>
                  <table style={styles.table}>
                    <thead>
                      <tr>
                        <th style={styles.th}>#</th>
                        <th style={styles.th}>Reference ID</th>
                        <th style={styles.th}>Voter</th>
                        <th style={styles.th}>Candidate</th>
                        <th style={styles.th}>Party</th>
                        <th style={styles.th}>Timestamp</th>
                      </tr>
                    </thead>
                    <tbody>
                      {logs.map((l, i) => (
                        <tr key={i} style={styles.tr}>
                          <td style={styles.td}>{i + 1}</td>
                          <td style={{
                            ...styles.td,
                            fontFamily: 'monospace',
                            color: '#AFA9EC',
                            fontSize: '12px',
                          }}>
                            {l.ref_id}
                          </td>
                          <td style={styles.td}>{l.voter_name}</td>
                          <td style={styles.td}>{l.candidate_name}</td>
                          <td style={styles.td}>{l.party}</td>
                          <td style={{...styles.td, color: '#555', fontSize: '12px'}}>
                            {new Date(l.timestamp).toLocaleString()}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </div>
          </div>
        )}

        {/* Announcements Tab */}
        {activeTab === 'announcements' && (
          <div style={styles.tabContent}>

            {/* Create Announcement */}
            <div style={{marginBottom: '20px', padding: '24px', borderRadius: '12px', background: '#16213e', border: '1px solid #2a2a4a'}}>
              <h3 style={{color: '#020101', fontSize: '16px', fontWeight: '600', margin: '0 0 20px'}}>
                📢 Create New Announcement
              </h3>
              <div style={{marginBottom: '14px'}}>
                <label style={{display: 'block', fontSize: '12px', color: '#888', textTransform: 'uppercase', letterSpacing: '1px', marginBottom: '8px'}}>
                  Title
                </label>
                <input
                  style={{width: '100%', padding: '12px 16px', background: '#1a1a2e', border: '1px solid #2a2a4a', borderRadius: '8px', color: '#ffffff', fontSize: '14px', boxSizing: 'border-box', fontFamily: "'Segoe UI', sans-serif", outline: 'none'}}
                  type="text"
                  placeholder="Announcement title"
                  value={newTitle}
                  onChange={e => setNewTitle(e.target.value)}
                />
              </div>
              <div style={{marginBottom: '14px'}}>
                <label style={{display: 'block', fontSize: '12px', color: '#888', textTransform: 'uppercase', letterSpacing: '1px', marginBottom: '8px'}}>
                  Type
                </label>
                <select
                  style={{width: '100%', padding: '12px 16px', background: '#1a1a2e', border: '1px solid #2a2a4a', borderRadius: '8px', color: '#ffffff', fontSize: '14px', fontFamily: "'Segoe UI', sans-serif", outline: 'none'}}
                  value={newType}
                  onChange={e => setNewType(e.target.value)}
                >
                  <option value="info">📢 Info</option>
                  <option value="urgent">🚨 Urgent</option>
                  <option value="warning">⚠️ Warning</option>
                  <option value="success">✅ Success</option>
                </select>
              </div>
              <div style={{marginBottom: '20px'}}>
                <label style={{display: 'block', fontSize: '12px', color: '#888', textTransform: 'uppercase', letterSpacing: '1px', marginBottom: '8px'}}>
                  Message
                </label>
                <textarea
                  style={{width: '100%', padding: '12px 16px', background: '#1a1a2e', border: '1px solid #2a2a4a', borderRadius: '8px', color: '#ffffff', fontSize: '14px', fontFamily: "'Segoe UI', sans-serif", outline: 'none', resize: 'vertical', boxSizing: 'border-box'}}
                  placeholder="Write your announcement..."
                  value={newMessage}
                  onChange={e => setNewMessage(e.target.value)}
                  rows={4}
                />
              </div>
              <button
                style={{padding: '12px 24px', background: '#7F77DD', color: 'white', border: 'none', borderRadius: '8px', fontSize: '14px', fontWeight: '600', cursor: 'pointer', fontFamily: "'Segoe UI', sans-serif"}}
                onClick={handleCreateAnnouncement}
                disabled={announcementLoading}
              >
                {announcementLoading ? '⏳ Posting...' : '📢 Post Announcement'}
              </button>
            </div>

            {/* Announcements List */}
            <div style={styles.tableCard}>
              <div style={styles.tableHeader}>
                <p style={styles.tableTitle}>All Announcements</p>
                <p style={styles.tableCount}>{announcements.length} total</p>
              </div>
              {announcements.length === 0 ? (
                <div style={styles.emptyBox}>
                  <p style={styles.emptyIcon}>📭</p>
                  <p style={styles.emptyText}>No announcements yet</p>
                </div>
              ) : (
                <div style={{padding: '20px', display: 'flex', flexDirection: 'column', gap: '12px'}}>
                  {announcements.map((a, i) => (
                    <div key={i} style={{background: '#1a1a2e', border: '1px solid #2a2a4a', borderRadius: '10px', padding: '16px 20px'}}>
                      <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start'}}>
                        <div>
                          <p style={{color: '#ffffff', fontSize: '15px', fontWeight: '600', margin: '0 0 4px'}}>{a.title}</p>
                          <p style={{color: '#555', fontSize: '12px', margin: '0 0 10px'}}>{new Date(a.created_at).toLocaleString()}</p>
                          <p style={{color: '#888', fontSize: '13px', lineHeight: '1.6', margin: 0}}>{a.message}</p>
                        </div>
                        <button
                          style={{padding: '6px 14px', background: '#2a1a1a', color: '#ff6b6b', border: '1px solid #5a2020', borderRadius: '6px', fontSize: '12px', cursor: 'pointer', fontFamily: "'Segoe UI', sans-serif", marginLeft: '16px', flexShrink: 0}}
                          onClick={() => handleDeleteAnnouncement(a.id)}
                        >
                          🗑️ Delete
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>

          </div>
        )}

        {/* Schedule Tab */}
        {activeTab === 'schedule' && (
          <div style={styles.tabContent}>

            {/* Create Event */}
            <div style={{marginBottom: '20px', padding: '24px', borderRadius: '12px', background: '#16213e', border: '1px solid #2a2a4a'}}>
              <h3 style={{color: '#ffffff', fontSize: '16px', fontWeight: '600', margin: '0 0 20px'}}>
                📅 Add New Schedule Event
              </h3>
              <div style={{display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '14px', marginBottom: '14px'}}>
                <div>
                  <label style={{display: 'block', fontSize: '12px', color: '#888', textTransform: 'uppercase', letterSpacing: '1px', marginBottom: '8px'}}>Title *</label>
                  <input
                    style={{width: '100%', padding: '12px 16px', background: '#1a1a2e', border: '1px solid #2a2a4a', borderRadius: '8px', color: '#ffffff', fontSize: '14px', boxSizing: 'border-box', fontFamily: "'Segoe UI', sans-serif", outline: 'none'}}
                    type="text"
                    placeholder="Event title"
                    value={newEventTitle}
                    onChange={e => setNewEventTitle(e.target.value)}
                  />
                </div>
                <div>
                  <label style={{display: 'block', fontSize: '12px', color: '#888', textTransform: 'uppercase', letterSpacing: '1px', marginBottom: '8px'}}>Phase</label>
                  <input
                    style={{width: '100%', padding: '12px 16px', background: '#1a1a2e', border: '1px solid #2a2a4a', borderRadius: '8px', color: '#ffffff', fontSize: '14px', boxSizing: 'border-box', fontFamily: "'Segoe UI', sans-serif", outline: 'none'}}
                    type="text"
                    placeholder="e.g. Phase 1"
                    value={newEventPhase}
                    onChange={e => setNewEventPhase(e.target.value)}
                  />
                </div>
                <div>
                  <label style={{display: 'block', fontSize: '12px', color: '#888', textTransform: 'uppercase', letterSpacing: '1px', marginBottom: '8px'}}>Date *</label>
                  <input
                    style={{width: '100%', padding: '12px 16px', background: '#1a1a2e', border: '1px solid #2a2a4a', borderRadius: '8px', color: '#ffffff', fontSize: '14px', boxSizing: 'border-box', fontFamily: "'Segoe UI', sans-serif", outline: 'none'}}
                    type="date"
                    value={newEventDate}
                    onChange={e => setNewEventDate(e.target.value)}
                  />
                </div>
                <div>
                  <label style={{display: 'block', fontSize: '12px', color: '#888', textTransform: 'uppercase', letterSpacing: '1px', marginBottom: '8px'}}>Time</label>
                  <input
                    style={{width: '100%', padding: '12px 16px', background: '#1a1a2e', border: '1px solid #2a2a4a', borderRadius: '8px', color: '#ffffff', fontSize: '14px', boxSizing: 'border-box', fontFamily: "'Segoe UI', sans-serif", outline: 'none'}}
                    type="text"
                    placeholder="e.g. 07:00 AM"
                    value={newEventTime}
                    onChange={e => setNewEventTime(e.target.value)}
                  />
                </div>
              </div>
              <div style={{marginBottom: '20px'}}>
                <label style={{display: 'block', fontSize: '12px', color: '#888', textTransform: 'uppercase', letterSpacing: '1px', marginBottom: '8px'}}>Description</label>
                <textarea
                  style={{width: '100%', padding: '12px 16px', background: '#1a1a2e', border: '1px solid #2a2a4a', borderRadius: '8px', color: '#ffffff', fontSize: '14px', fontFamily: "'Segoe UI', sans-serif", outline: 'none', resize: 'vertical', boxSizing: 'border-box'}}
                  placeholder="Event description..."
                  value={newEventDesc}
                  onChange={e => setNewEventDesc(e.target.value)}
                  rows={3}
                />
              </div>
              <button
                style={{padding: '12px 24px', background: '#7F77DD', color: 'white', border: 'none', borderRadius: '8px', fontSize: '14px', fontWeight: '600', cursor: 'pointer', fontFamily: "'Segoe UI', sans-serif"}}
                onClick={handleCreateEvent}
                disabled={scheduleLoading}
              >
                {scheduleLoading ? '⏳ Adding...' : '📅 Add Event'}
              </button>
            </div>

            {/* Events List */}
            <div style={styles.tableCard}>
              <div style={styles.tableHeader}>
                <p style={styles.tableTitle}>All Schedule Events</p>
                <p style={styles.tableCount}>{scheduleEvents.length} events</p>
              </div>
              {scheduleEvents.length === 0 ? (
                <div style={styles.emptyBox}>
                  <p style={styles.emptyIcon}>📅</p>
                  <p style={styles.emptyText}>No events yet</p>
                </div>
              ) : (
                <div style={{padding: '20px', display: 'flex', flexDirection: 'column', gap: '12px'}}>
                  {scheduleEvents.map((e, i) => (
                    <div key={i} style={{background: '#1a1a2e', border: '1px solid #2a2a4a', borderRadius: '10px', padding: '16px 20px'}}>
                      <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: '12px'}}>
                        <div style={{flex: 1}}>
                          <p style={{color: '#ffffff', fontSize: '15px', fontWeight: '600', margin: '0 0 4px'}}>{e.title}</p>
                          <p style={{color: '#555', fontSize: '12px', margin: '0 0 8px'}}>
                            {new Date(e.event_date).toLocaleDateString('en-IN', {day: 'numeric', month: 'long', year: 'numeric'})}
                            {e.event_time && ` · ${e.event_time}`}
                            {e.phase && ` · ${e.phase}`}
                          </p>
                          {e.description && <p style={{color: '#666', fontSize: '13px', margin: 0}}>{e.description}</p>}
                        </div>
                        <div style={{display: 'flex', flexDirection: 'column', gap: '8px', flexShrink: 0}}>
                          <select
                            style={{padding: '6px 10px', background: '#16213e', border: '1px solid #2a2a4a', borderRadius: '6px', color: '#ffffff', fontSize: '12px', fontFamily: "'Segoe UI', sans-serif", cursor: 'pointer'}}
                            value={e.status}
                            onChange={ev => handleUpdateEventStatus(e.id, ev.target.value)}
                          >
                            <option value="upcoming">📅 Upcoming</option>
                            <option value="ongoing">⏳ Ongoing</option>
                            <option value="completed">✓ Completed</option>
                          </select>
                          <button
                            style={{padding: '6px 14px', background: '#2a1a1a', color: '#ff6b6b', border: '1px solid #5a2020', borderRadius: '6px', fontSize: '12px', cursor: 'pointer', fontFamily: "'Segoe UI', sans-serif"}}
                            onClick={() => handleDeleteEvent(e.id)}
                          >
                            🗑️ Delete
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>

          </div>
        )}

        {/* Complaints Tab */}
        {activeTab === 'complaints' && (
          <div style={styles.tabContent}>
            <div style={styles.tableCard}>
              <div style={styles.tableHeader}>
                <p style={styles.tableTitle}>Complaints & Queries</p>
                <p style={styles.tableCount}>{complaints.length} total</p>
              </div>
              {complaints.length === 0 ? (
                <div style={styles.emptyBox}>
                  <p style={styles.emptyIcon}>📝</p>
                  <p style={styles.emptyText}>No complaints submitted yet</p>
                </div>
              ) : (
                <div style={{ padding: '20px' }}>
                  {complaints.map((c, i) => (
                    <ComplaintItem
                      key={i}
                      complaint={c}
                      onUpdate={handleUpdateComplaint}
                    />
                  ))}
                </div>
              )}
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
    display: 'flex',
    fontFamily: "'Segoe UI', sans-serif",
    background: '#1a1a2e',
    color: '#ffffff',
  },
  sidebar: {
    width: '240px',
    background: '#16213e',
    borderRight: '1px solid #2a2a4a',
    display: 'flex',
    flexDirection: 'column',
    flexShrink: 0,
  },
  sidebarTop: {
    padding: '28px 24px',
    borderBottom: '1px solid #2a2a4a',
  },
  sidebarLogo: {
    color: '#AFA9EC',
    fontSize: '18px',
    fontWeight: '600',
    display: 'block',
    marginBottom: '4px',
  },
  sidebarSub: {
    color: '#444',
    fontSize: '12px',
    margin: 0,
    textTransform: 'uppercase',
    letterSpacing: '1px',
  },
  sidebarMenu: {
    padding: '16px 0',
    flex: 1,
  },
  sidebarItem: {
    display: 'flex',
    alignItems: 'center',
    gap: '12px',
    padding: '12px 24px',
    cursor: 'pointer',
  },
  sidebarItemIcon: {
    fontSize: '18px',
    width: '24px',
  },
  sidebarItemLabel: {
    fontSize: '14px',
    fontWeight: '500',
  },
  sidebarBottom: {
    padding: '20px 24px',
    borderTop: '1px solid #2a2a4a',
  },
  adminInfo: {
    display: 'flex',
    alignItems: 'center',
    gap: '10px',
    marginBottom: '14px',
  },
  adminAvatar: {
    width: '36px',
    height: '36px',
    background: '#7F77DD',
    borderRadius: '50%',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    fontSize: '14px',
    fontWeight: '700',
    color: 'white',
    flexShrink: 0,
  },
  adminName: {
    color: '#ffffff',
    fontSize: '14px',
    fontWeight: '600',
    margin: '0 0 2px',
  },
  adminRole: {
    color: '#444',
    fontSize: '11px',
    margin: 0,
  },
  logoutBtn: {
    width: '100%',
    padding: '10px',
    background: 'transparent',
    color: '#555',
    border: '1px solid #2a2a4a',
    borderRadius: '8px',
    fontSize: '13px',
    cursor: 'pointer',
    fontFamily: "'Segoe UI', sans-serif",
  },
  main: {
    flex: 1,
    overflow: 'auto',
  },
  topBar: {
    padding: '28px 36px',
    borderBottom: '1px solid #2a2a4a',
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  pageTitle: {
    fontSize: '24px',
    fontWeight: '700',
    color: '#ffffff',
    margin: '0 0 4px',
  },
  pageSubtitle: {
    color: '#555',
    fontSize: '13px',
    margin: 0,
  },
  topBarRight: {
    display: 'flex',
    gap: '10px',
  },
  resultsBtn: {
    padding: '10px 20px',
    background: '#1D9E75',
    color: 'white',
    border: 'none',
    borderRadius: '8px',
    fontSize: '13px',
    fontWeight: '600',
    cursor: 'pointer',
    fontFamily: "'Segoe UI', sans-serif",
  },
  tabContent: {
    padding: '28px 36px',
  },
  statsGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(4, 1fr)',
    gap: '16px',
    marginBottom: '20px',
  },
  statCard: {
    background: '#16213e',
    border: '1px solid #2a2a4a',
    borderRadius: '12px',
    padding: '20px',
  },
  statCardTop: {
    display: 'flex',
    alignItems: 'center',
    gap: '8px',
    marginBottom: '12px',
  },
  statCardIcon: {
    fontSize: '18px',
  },
  statCardLabel: {
    fontSize: '12px',
    fontWeight: '600',
    textTransform: 'uppercase',
    letterSpacing: '0.5px',
  },
  statCardValue: {
    fontSize: '36px',
    fontWeight: '700',
    margin: 0,
  },
  turnoutCard: {
    background: '#16213e',
    border: '1px solid #2a2a4a',
    borderRadius: '12px',
    padding: '24px',
    marginBottom: '20px',
  },
  turnoutHeader: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: '12px',
  },
  turnoutLabel: {
    color: '#888',
    fontSize: '13px',
    textTransform: 'uppercase',
    letterSpacing: '1px',
    margin: 0,
  },
  turnoutPercent: {
    color: '#AFA9EC',
    fontSize: '24px',
    fontWeight: '700',
    margin: 0,
  },
  turnoutBg: {
    background: '#2a2a4a',
    borderRadius: '6px',
    height: '10px',
    overflow: 'hidden',
    marginBottom: '10px',
  },
  turnoutFill: {
    height: '100%',
    background: '#7F77DD',
    borderRadius: '6px',
    transition: 'width 1s ease',
  },
  turnoutNote: {
    color: '#444',
    fontSize: '13px',
    margin: 0,
  },
  controlsCard: {
    background: '#16213e',
    border: '1px solid #2a2a4a',
    borderRadius: '12px',
    padding: '24px',
  },
  controlsTitle: {
    color: '#ffffff',
    fontSize: '16px',
    fontWeight: '600',
    margin: '0 0 8px',
  },
  controlsText: {
    color: '#555',
    fontSize: '13px',
    margin: '0 0 20px',
    lineHeight: '1.6',
  },
  controlsRow: {
    display: 'flex',
    gap: '12px',
  },
  viewBtn: {
    padding: '12px 24px',
    background: '#1D9E75',
    color: 'white',
    border: 'none',
    borderRadius: '8px',
    fontSize: '14px',
    fontWeight: '600',
    cursor: 'pointer',
    fontFamily: "'Segoe UI', sans-serif",
  },
  resetBtn: {
    padding: '12px 24px',
    background: '#2a1a1a',
    color: '#ff6b6b',
    border: '1px solid #5a2020',
    borderRadius: '8px',
    fontSize: '14px',
    fontWeight: '600',
    cursor: 'pointer',
    fontFamily: "'Segoe UI', sans-serif",
  },
  tableCard: {
    background: '#16213e',
    border: '1px solid #2a2a4a',
    borderRadius: '12px',
    overflow: 'hidden',
  },
  tableHeader: {
    padding: '20px 24px',
    borderBottom: '1px solid #2a2a4a',
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  tableTitle: {
    color: '#ffffff',
    fontSize: '15px',
    fontWeight: '600',
    margin: 0,
  },
  tableCount: {
    color: '#555',
    fontSize: '13px',
    margin: 0,
  },
  tableWrapper: {
    overflowX: 'auto',
  },
  table: {
    width: '100%',
    borderCollapse: 'collapse',
  },
  th: {
    padding: '12px 16px',
    textAlign: 'left',
    fontSize: '11px',
    color: '#555',
    textTransform: 'uppercase',
    letterSpacing: '1px',
    borderBottom: '1px solid #2a2a4a',
    background: '#1a1a2e',
  },
  tr: {
    borderBottom: '1px solid #2a2a4a',
  },
  td: {
    padding: '14px 16px',
    fontSize: '14px',
    color: '#888',
  },
  voterCell: {
    display: 'flex',
    alignItems: 'center',
    gap: '10px',
    color: '#ffffff',
  },
  voterCellAvatar: {
    width: '30px',
    height: '30px',
    background: '#2a2a4a',
    borderRadius: '50%',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    fontSize: '12px',
    fontWeight: '700',
    color: '#AFA9EC',
    flexShrink: 0,
  },
  badge: {
    padding: '4px 12px',
    borderRadius: '20px',
    fontSize: '12px',
    fontWeight: '600',
  },
  emptyBox: {
    textAlign: 'center',
    padding: '60px',
  },
  emptyIcon: {
    fontSize: '40px',
    marginBottom: '12px',
  },
  emptyText: {
    color: '#444',
    fontSize: '15px',
    margin: 0,
  },
};

export default AdminDashboard;