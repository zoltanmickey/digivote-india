import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';

const API = 'https://digivote-backend-dnfq.onrender.com/api';

function Results() {
  const navigate = useNavigate();
  const adminToken = localStorage.getItem('adminToken');

  React.useEffect(() => {
    if (!adminToken) {
      navigate('/admin');
    }
  }, []);

  const [results, setResults] = useState([]);
  const [constituency, setConstituency] = useState(1);
  const [loading, setLoading] = useState(false);

  const constituencies = [
    { id: 1, name: 'Tirur' },
    { id: 2, name: 'Malappuram' },
    { id: 3, name: 'Kozhikode' },
    { id: 4, name: 'Thrissur' },
    { id: 5, name: 'Ernakulam' },
  ];

  useEffect(() => {
    fetchResults();
  }, [constituency]);

  const fetchResults = async () => {
    setLoading(true);
    try {
      const res = await axios.get(`${API}/votes/results/${constituency}`);
      setResults(res.data);
    } catch (err) {
      console.error(err);
    }
    setLoading(false);
  };

  const totalVotes = results.reduce((sum, r) => sum + parseInt(r.vote_count), 0);
  const leader = results[0];

  return (
    <div style={styles.container}>

      {/* Header */}
      <div style={styles.header}>
        <span style={styles.headerLogo} onClick={() => navigate('/home')}>
          🗳️ DigiVote India
        </span>
        <div style={styles.liveBadge}>
          <span style={styles.liveDot} />
          LIVE
        </div>
      </div>

      {/* Hero */}
      <div style={styles.hero}>
        <h1 style={styles.heroTitle}>📊 Live Election Results</h1>
        <p style={styles.heroSubtitle}>
          Results update in real time as votes are cast
        </p>
      </div>

      <div style={styles.content}>

        {/* Constituency Selector */}
        <div style={styles.selectorCard}>
          <label style={styles.selectorLabel}>Select Constituency</label>
          <div style={styles.selectorRow}>
            {constituencies.map(c => (
              <button
                key={c.id}
                style={{
                  ...styles.selectorBtn,
                  background: constituency == c.id ? '#7F77DD' : '#1a1a2e',
                  color: constituency == c.id ? 'white' : '#555',
                  border: constituency == c.id
                    ? '1px solid #7F77DD'
                    : '1px solid #2a2a4a',
                }}
                onClick={() => setConstituency(c.id)}
              >
                {c.name}
              </button>
            ))}
          </div>
        </div>

        {/* Summary Stats */}
        <div style={styles.statsRow}>
          <div style={styles.statCard}>
            <p style={styles.statNumber}>{totalVotes}</p>
            <p style={styles.statLabel}>Total Votes Cast</p>
          </div>
          <div style={styles.statCard}>
            <p style={styles.statNumber}>{results.length}</p>
            <p style={styles.statLabel}>Candidates</p>
          </div>
          <div style={styles.statCard}>
            <p style={styles.statNumber}>
              {leader && totalVotes > 0 ? leader.name.split(' ')[0] : '—'}
            </p>
            <p style={styles.statLabel}>Currently Leading</p>
          </div>
        </div>

        {/* Leader Banner */}
        {leader && totalVotes > 0 && (
          <div style={styles.leaderBanner}>
            <div style={styles.leaderLeft}>
              <div style={styles.leaderAvatar}>
                {leader.name.charAt(0)}
              </div>
              <div>
                <p style={styles.leaderTag}>🏆 Currently Leading</p>
                <p style={styles.leaderName}>{leader.name}</p>
                <p style={styles.leaderParty}>{leader.party}</p>
              </div>
            </div>
            <div style={styles.leaderRight}>
              <p style={styles.leaderVotes}>{leader.vote_count}</p>
              <p style={styles.leaderVotesLabel}>votes</p>
            </div>
          </div>
        )}

        {/* Results List */}
        {loading ? (
          <div style={styles.loadingBox}>
            <p style={styles.loadingText}>Loading results...</p>
          </div>
        ) : (
          <div style={styles.resultsList}>
            {results.map((r, i) => {
              const percent = totalVotes > 0
                ? Math.round((parseInt(r.vote_count) / totalVotes) * 100)
                : 0;
              const barColors = ['#7F77DD', '#1D9E75', '#D85A30', '#BA7517', '#185FA5'];
              return (
                <div key={i} style={styles.resultCard}>
                  <div style={styles.resultTop}>
                    <div style={styles.resultLeft}>
                      <div style={{
                        ...styles.resultRank,
                        background: i === 0 ? '#7F77DD' : '#2a2a4a',
                      }}>
                        {i + 1}
                      </div>
                      <div style={styles.resultAvatar}>
                        {r.name.charAt(0)}
                      </div>
                      <div>
                        <p style={styles.resultName}>{r.name}</p>
                        <p style={styles.resultParty}>{r.party} · {r.symbol}</p>
                      </div>
                    </div>
                    <div style={styles.resultRight}>
                      <p style={styles.resultVotes}>{r.vote_count}</p>
                      <p style={styles.resultPercent}>{percent}%</p>
                    </div>
                  </div>
                  <div style={styles.barBg}>
                    <div style={{
                      ...styles.barFill,
                      width: `${percent}%`,
                      background: barColors[i] || '#555',
                    }} />
                  </div>
                </div>
              );
            })}
          </div>
        )}

        {/* Buttons */}
        <div style={styles.btnRow}>
          <button style={styles.btn} onClick={fetchResults}>
            🔄 Refresh Results
          </button>
          <button style={styles.btnOutline} onClick={() => navigate('/home')}>
            ← Home
          </button>
        </div>

      </div>

      {/* Footer */}
      <div style={styles.footer}>
        <p style={styles.footerText}>
          Results are updated in real time · DigiVote India © 2026
        </p>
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
  liveBadge: {
    display: 'flex',
    alignItems: 'center',
    gap: '6px',
    background: '#2a1a1a',
    border: '1px solid #5a2020',
    borderRadius: '20px',
    padding: '4px 12px',
    fontSize: '12px',
    color: '#ff6b6b',
    fontWeight: '700',
    letterSpacing: '1px',
  },
  liveDot: {
    width: '8px',
    height: '8px',
    background: '#ff6b6b',
    borderRadius: '50%',
    display: 'inline-block',
  },
  hero: {
    textAlign: 'center',
    padding: '50px 40px 30px',
  },
  heroTitle: {
    fontSize: '36px',
    fontWeight: '700',
    color: '#ffffff',
    margin: '0 0 12px',
  },
  heroSubtitle: {
    color: '#555',
    fontSize: '15px',
    margin: 0,
  },
  content: {
    maxWidth: '750px',
    margin: '0 auto',
    padding: '20px 20px 60px',
  },
  selectorCard: {
    background: '#16213e',
    border: '1px solid #2a2a4a',
    borderRadius: '12px',
    padding: '20px 24px',
    marginBottom: '20px',
  },
  selectorLabel: {
    color: '#555',
    fontSize: '12px',
    textTransform: 'uppercase',
    letterSpacing: '1px',
    display: 'block',
    marginBottom: '12px',
  },
  selectorRow: {
    display: 'flex',
    gap: '10px',
    flexWrap: 'wrap',
  },
  selectorBtn: {
    padding: '8px 18px',
    borderRadius: '20px',
    fontSize: '13px',
    fontWeight: '500',
    cursor: 'pointer',
    fontFamily: "'Segoe UI', sans-serif",
  },
  statsRow: {
    display: 'grid',
    gridTemplateColumns: 'repeat(3, 1fr)',
    gap: '16px',
    marginBottom: '20px',
  },
  statCard: {
    background: '#16213e',
    border: '1px solid #2a2a4a',
    borderRadius: '12px',
    padding: '20px',
    textAlign: 'center',
  },
  statNumber: {
    fontSize: '28px',
    fontWeight: '700',
    color: '#AFA9EC',
    margin: '0 0 6px',
  },
  statLabel: {
    color: '#555',
    fontSize: '12px',
    margin: 0,
    textTransform: 'uppercase',
    letterSpacing: '1px',
  },
  leaderBanner: {
    background: '#1e1e3a',
    border: '1px solid #7F77DD',
    borderRadius: '12px',
    padding: '20px 24px',
    marginBottom: '20px',
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  leaderLeft: {
    display: 'flex',
    alignItems: 'center',
    gap: '16px',
  },
  leaderAvatar: {
    width: '50px',
    height: '50px',
    background: '#7F77DD',
    borderRadius: '50%',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    fontSize: '20px',
    fontWeight: '700',
    color: 'white',
  },
  leaderTag: {
    color: '#AFA9EC',
    fontSize: '12px',
    margin: '0 0 4px',
    fontWeight: '600',
  },
  leaderName: {
    fontSize: '18px',
    fontWeight: '700',
    color: '#ffffff',
    margin: '0 0 4px',
  },
  leaderParty: {
    color: '#555',
    fontSize: '13px',
    margin: 0,
  },
  leaderRight: {
    textAlign: 'right',
  },
  leaderVotes: {
    fontSize: '36px',
    fontWeight: '700',
    color: '#AFA9EC',
    margin: 0,
  },
  leaderVotesLabel: {
    color: '#555',
    fontSize: '13px',
    margin: 0,
  },
  loadingBox: {
    textAlign: 'center',
    padding: '60px',
  },
  loadingText: {
    color: '#555',
    fontSize: '16px',
  },
  resultsList: {
    display: 'flex',
    flexDirection: 'column',
    gap: '12px',
    marginBottom: '24px',
  },
  resultCard: {
    background: '#16213e',
    border: '1px solid #2a2a4a',
    borderRadius: '12px',
    padding: '20px 24px',
  },
  resultTop: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: '14px',
  },
  resultLeft: {
    display: 'flex',
    alignItems: 'center',
    gap: '12px',
  },
  resultRank: {
    width: '28px',
    height: '28px',
    borderRadius: '50%',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    fontSize: '13px',
    fontWeight: '700',
    color: 'white',
  },
  resultAvatar: {
    width: '40px',
    height: '40px',
    background: '#2a2a4a',
    borderRadius: '50%',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    fontSize: '16px',
    fontWeight: '700',
    color: '#AFA9EC',
  },
  resultName: {
    fontWeight: '600',
    color: '#ffffff',
    margin: '0 0 4px',
    fontSize: '15px',
  },
  resultParty: {
    color: '#555',
    fontSize: '12px',
    margin: 0,
  },
  resultRight: {
    textAlign: 'right',
  },
  resultVotes: {
    fontSize: '24px',
    fontWeight: '700',
    color: '#AFA9EC',
    margin: 0,
  },
  resultPercent: {
    color: '#555',
    fontSize: '13px',
    margin: 0,
  },
  barBg: {
    background: '#2a2a4a',
    borderRadius: '4px',
    height: '6px',
    overflow: 'hidden',
  },
  barFill: {
    height: '100%',
    borderRadius: '4px',
    transition: 'width 0.8s ease',
  },
  btnRow: {
    display: 'flex',
    gap: '12px',
    flexWrap: 'wrap',
  },
  btn: {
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
  btnOutline: {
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
  footer: {
    borderTop: '1px solid #2a2a4a',
    padding: '20px',
    textAlign: 'center',
  },
  footerText: {
    color: '#333',
    fontSize: '12px',
    margin: 0,
  },
};

export default Results;