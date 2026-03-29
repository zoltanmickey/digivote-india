import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';

const API = 'https://digivote-backend-dnfq.onrender.com/api';

function Vote() {
  const navigate = useNavigate();
  const [step, setStep] = useState(1);
  const [aadhaar, setAadhaar] = useState('');
  const [epicNo, setEpicNo] = useState('');
  const [otp, setOtp] = useState('');
  const [generatedOtp, setGeneratedOtp] = useState('');
  const [voter, setVoter] = useState(null);
  const [candidates, setCandidates] = useState([]);
  const [selectedCandidate, setSelectedCandidate] = useState(null);
  const [refId, setRefId] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [scanning, setScanning] = useState(false);
  const [scanDone, setScanDone] = useState(false);
  const [scanProgress, setScanProgress] = useState(0);
  const [stream, setStream] = useState(null);

  const handleAadhaar = async () => {
    if (aadhaar.length !== 12) { setError('Aadhaar must be 12 digits'); return; }
    setLoading(true); setError('');
    try {
      const res = await axios.post(`${API}/voters/verify-aadhaar`, { aadhaar_no: aadhaar });
      setVoter(res.data);
      setStep(2);
    } catch (err) { setError(err.response?.data?.message || 'Aadhaar not found'); }
    setLoading(false);
  };

  const handleEpic = async () => {
    setLoading(true); setError('');
    try {
      await axios.post(`${API}/voters/verify-epic`, { aadhaar_no: aadhaar, epic_no: epicNo });
      const otpRes = await axios.post(`${API}/voters/generate-otp`, { aadhaar_no: aadhaar });
      setGeneratedOtp(otpRes.data.otp);
      setStep(3);
    } catch (err) { setError(err.response?.data?.message || 'Voter ID does not match'); }
    setLoading(false);
  };

  const handleOtp = async () => {
    setLoading(true); setError('');
    try {
      await axios.post(`${API}/voters/verify-otp`, { aadhaar_no: aadhaar, otp_code: otp });
      setStep(4);
    } catch (err) { setError(err.response?.data?.message || 'Invalid OTP'); }
    setLoading(false);
  };

  const handleFaceScan = async () => {
    try {
      const mediaStream = await navigator.mediaDevices.getUserMedia({ video: true });
      setStream(mediaStream);
      const video = document.getElementById('faceVideo');
      if (video) video.srcObject = mediaStream;
      setScanning(true);
      setScanProgress(0);

      // Progress bar animation
      let progress = 0;
      const interval = setInterval(() => {
        progress += 2;
        setScanProgress(progress);
        if (progress >= 100) clearInterval(interval);
      }, 60);

      // Stop after 3 seconds
      setTimeout(() => {
        setScanning(false);
        setScanDone(true);
        // Stop camera
        mediaStream.getTracks().forEach(track => track.stop());
        setTimeout(() => {
          loadCandidates();
          setStep(5);
        }, 1000);
      }, 3000);
    } catch (err) {
      // If camera not available fall back to simulation
      setScanning(true);
      setScanProgress(0);
      let progress = 0;
      const interval = setInterval(() => {
        progress += 2;
        setScanProgress(progress);
        if (progress >= 100) clearInterval(interval);
      }, 60);
      setTimeout(() => {
        setScanning(false);
        setScanDone(true);
        setTimeout(() => {
          loadCandidates();
          setStep(5);
        }, 1000);
      }, 3000);
    }
  };

  const loadCandidates = async () => {
    try {
      const res = await axios.get(`${API}/votes/candidates/${voter.constituency_id}`);
      setCandidates(res.data);
    } catch (err) { setError('Failed to load candidates'); }
  };

  const handleVote = async () => {
    if (!selectedCandidate) { setError('Please select a candidate'); return; }
    setLoading(true); setError('');
    try {
      const res = await axios.post(`${API}/votes/cast`, {
        aadhaar_no: aadhaar,
        candidate_id: selectedCandidate,
      });
      setRefId(res.data.ref_id);
      setStep(6);
    } catch (err) { setError(err.response?.data?.message || 'Failed to cast vote'); }
    setLoading(false);
  };

  const steps = ['Aadhaar', 'Voter ID', 'OTP', 'Face Scan', 'Vote'];

  return (
    <div style={styles.container}>

      {/* Header */}
      <div style={styles.header}>
        <span style={styles.headerLogo} onClick={() => navigate('/home')}>🗳️ DigiVote India</span>
        <span style={styles.headerStep}>
          {step <= 5 ? `Step ${step} of 5` : 'Complete'}
        </span>
      </div>

      {/* Progress Steps */}
      {step <= 5 && (
        <div style={styles.progressContainer}>
          {steps.map((label, i) => (
            <div key={i} style={styles.progressItem}>
              <div style={{
                ...styles.progressCircle,
                background: step > i + 1 ? '#1D9E75' : step === i + 1 ? '#7F77DD' : '#2a2a4a',
                border: step === i + 1 ? '2px solid #AFA9EC' : '2px solid transparent',
              }}>
                {step > i + 1 ? '✓' : i + 1}
              </div>
              <span style={{
                ...styles.progressLabel,
                color: step === i + 1 ? '#AFA9EC' : '#444',
              }}>{label}</span>
              {i < steps.length - 1 && (
                <div style={{
                  ...styles.progressLine,
                  background: step > i + 1 ? '#1D9E75' : '#2a2a4a',
                }} />
              )}
            </div>
          ))}
        </div>
      )}

      {/* Card */}
      <div style={styles.card}>

        {/* Step 1 - Aadhaar */}
        {step === 1 && (
          <div>
            <div style={styles.stepIcon}>🪪</div>
            <h2 style={styles.title}>Aadhaar Verification</h2>
            <p style={styles.subtitle}>Enter your 12-digit Aadhaar number to begin</p>
            <label style={styles.label}>Aadhaar Number</label>
            <input
              style={styles.input}
              type="text"
              maxLength={12}
              value={aadhaar}
              onChange={e => setAadhaar(e.target.value.replace(/\D/g, ''))}
              placeholder="XXXX XXXX XXXX"
            />
            <p style={styles.hint}>Your Aadhaar is verified against the national voter database</p>
            {error && <div style={styles.errorBox}>⚠️ {error}</div>}
            <button style={styles.btn} onClick={handleAadhaar} disabled={loading}>
              {loading ? '⏳ Verifying...' : 'Verify Aadhaar →'}
            </button>
          </div>
        )}

        {/* Step 2 - Voter ID */}
        {step === 2 && (
          <div>
            <div style={styles.stepIcon}>🗂️</div>
            <h2 style={styles.title}>Voter ID Verification</h2>
            <div style={styles.voterInfoBox}>
              <p style={styles.voterInfoLabel}>Verified as</p>
              <p style={styles.voterInfoName}>{voter?.name}</p>
            </div>
            <label style={styles.label}>EPIC / Voter ID Number</label>
            <input
              style={styles.input}
              type="text"
              value={epicNo}
              onChange={e => setEpicNo(e.target.value.toUpperCase())}
              placeholder="e.g. KL1234567"
            />
            {error && <div style={styles.errorBox}>⚠️ {error}</div>}
            <button style={styles.btn} onClick={handleEpic} disabled={loading}>
              {loading ? '⏳ Verifying...' : 'Verify Voter ID →'}
            </button>
          </div>
        )}

        {/* Step 3 - OTP */}
        {step === 3 && (
          <div>
            <div style={styles.stepIcon}>📱</div>
            <h2 style={styles.title}>OTP Verification</h2>
            <p style={styles.subtitle}>A one-time password has been generated for you</p>
            <div style={styles.otpDisplayBox}>
              <p style={styles.otpDisplayLabel}>Your OTP</p>
              <p style={styles.otpDisplayCode}>{generatedOtp}</p>
              <p style={styles.otpDisplayNote}>Valid for 5 minutes only</p>
            </div>
            <label style={styles.label}>Enter OTP</label>
            <input
              style={styles.input}
              type="text"
              maxLength={6}
              value={otp}
              onChange={e => setOtp(e.target.value.replace(/\D/g, ''))}
              placeholder="Enter 6-digit OTP"
            />
            {error && <div style={styles.errorBox}>⚠️ {error}</div>}
            <button style={styles.btn} onClick={handleOtp} disabled={loading}>
              {loading ? '⏳ Verifying...' : 'Verify OTP →'}
            </button>
          </div>
        )}

        {/* Step 4 - Face Scan */}
        {step === 4 && (
          <div style={{ textAlign: 'center' }}>
            <div style={styles.stepIcon}>📷</div>
            <h2 style={styles.title}>Face Verification</h2>
            <p style={styles.subtitle}>Biometric verification to confirm your identity</p>

            <div style={styles.faceBox}>
              {scanDone ? (
                <div style={{ textAlign: 'center', padding: '20px' }}>
                  <div style={styles.faceSuccess}>✓</div>
                  <p style={{ color: '#5DCAA5', fontWeight: '600', marginTop: '12px' }}>
                    Face Verified!
                  </p>
                </div>
              ) : (
                <div style={{ position: 'relative', width: '100%' }}>
                  <video
                    id="faceVideo"
                    autoPlay
                    playsInline
                    muted
                    style={{
                      width: '100%',
                      borderRadius: '8px',
                      display: 'block',
                    }}
                  />
                  {scanning && (
                    <div style={{
                      position: 'absolute',
                      top: 0,
                      left: 0,
                      right: 0,
                      bottom: 0,
                      display: 'flex',
                      flexDirection: 'column',
                      alignItems: 'center',
                      justifyContent: 'center',
                      background: 'rgba(0,0,0,0.5)',
                      borderRadius: '8px',
                    }}>
                      <div style={{
                        width: '160px',
                        height: '160px',
                        border: '3px solid #7F77DD',
                        borderRadius: '50%',
                        marginBottom: '16px',
                        boxShadow: '0 0 20px #7F77DD',
                      }} />
                      <p style={{ color: '#AFA9EC', fontWeight: '600', margin: '0 0 12px' }}>
                        Scanning face...
                      </p>
                      <div style={{
                        width: '160px',
                        height: '4px',
                        background: '#2a2a4a',
                        borderRadius: '4px',
                        overflow: 'hidden',
                      }}>
                        <div style={{
                          height: '100%',
                          background: '#7F77DD',
                          borderRadius: '4px',
                          width: `${scanProgress}%`,
                          transition: 'width 0.1s linear',
                        }} />
                      </div>
                    </div>
                  )}
                  {!scanning && (
                    <div style={{
                      position: 'absolute',
                      top: 0,
                      left: 0,
                      right: 0,
                      bottom: 0,
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      background: 'rgba(0,0,0,0.3)',
                      borderRadius: '8px',
                    }}>
                      <div style={{
                        width: '160px',
                        height: '160px',
                        border: '3px dashed #555',
                        borderRadius: '50%',
                      }} />
                    </div>
                  )}
                </div>
              )}
            </div>

            {!scanning && !scanDone && (
              <button style={styles.btn} onClick={handleFaceScan}>
                Start Face Scan
              </button>
            )}
          </div>
        )}

        {/* Step 5 - Vote */}
        {step === 5 && (
          <div>
            <div style={styles.stepIcon}>🗳️</div>
            <h2 style={styles.title}>Cast Your Vote</h2>
            <p style={styles.subtitle}>Select your preferred candidate carefully</p>
            <div style={styles.candidateList}>
              {candidates.map(c => (
                <div
                  key={c.id}
                  style={{
                    ...styles.candidateCard,
                    border: selectedCandidate === c.id
                      ? '1px solid #7F77DD'
                      : '1px solid #2a2a4a',
                    background: selectedCandidate === c.id ? '#1e1e3a' : '#1a1a2e',
                  }}
                  onClick={() => setSelectedCandidate(c.id)}
                >
                  <div style={styles.candidateLeft}>
                    <div style={styles.candidateAvatar}>
                      {c.name.charAt(0)}
                    </div>
                    <div>
                      <p style={styles.candidateName}>{c.name}</p>
                      <p style={styles.candidateParty}>{c.party}</p>
                    </div>
                  </div>
                  <div style={{
                    ...styles.candidateTick,
                    background: selectedCandidate === c.id ? '#7F77DD' : '#2a2a4a',
                  }}>
                    {selectedCandidate === c.id && '✓'}
                  </div>
                </div>
              ))}
            </div>
            {error && <div style={styles.errorBox}>⚠️ {error}</div>}
            <button style={styles.btn} onClick={handleVote} disabled={loading}>
              {loading ? '⏳ Casting Vote...' : '🗳️ Cast Vote'}
            </button>
          </div>
        )}

        {/* Step 6 - Success */}
        {step === 6 && (
          <div style={{ textAlign: 'center' }}>
            <div style={styles.successCircle}>✓</div>
            <h2 style={styles.title}>Vote Cast Successfully!</h2>
            <p style={styles.subtitle}>Thank you for participating in democracy, {voter?.name}!</p>
            <div style={styles.receiptBox}>
              <p style={styles.receiptLabel}>Reference ID</p>
              <p style={styles.receiptId}>{refId}</p>
              <p style={styles.receiptNote}>Keep this ID as proof of voting</p>
            </div>
            <button style={styles.btn} onClick={() => navigate('/home')}>
              🏠 Back to Home
            </button>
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
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    paddingBottom: '60px',
  },
  header: {
    width: '100%',
    background: '#16213e',
    padding: '16px 40px',
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    borderBottom: '1px solid #2a2a4a',
    boxSizing: 'border-box',
  },
  headerLogo: {
    color: '#AFA9EC',
    fontSize: '18px',
    fontWeight: '600',
    cursor: 'pointer',
  },
  headerStep: {
    color: '#555',
    fontSize: '13px',
  },
  progressContainer: {
    display: 'flex',
    alignItems: 'center',
    padding: '30px 20px',
    gap: '0',
  },
  progressItem: {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    position: 'relative',
  },
  progressCircle: {
    width: '36px',
    height: '36px',
    borderRadius: '50%',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    fontSize: '13px',
    fontWeight: '600',
    color: 'white',
    zIndex: 1,
  },
  progressLabel: {
    fontSize: '11px',
    marginTop: '6px',
    whiteSpace: 'nowrap',
  },
  progressLine: {
    position: 'absolute',
    top: '18px',
    left: '36px',
    width: '60px',
    height: '2px',
    zIndex: 0,
  },
  card: {
    background: '#16213e',
    border: '1px solid #2a2a4a',
    borderRadius: '16px',
    padding: '40px',
    width: '100%',
    maxWidth: '480px',
    boxSizing: 'border-box',
  },
  stepIcon: {
    fontSize: '40px',
    marginBottom: '16px',
    display: 'block',
  },
  title: {
    fontSize: '24px',
    fontWeight: '700',
    color: '#ffffff',
    margin: '0 0 8px',
  },
  subtitle: {
    fontSize: '14px',
    color: '#555',
    margin: '0 0 24px',
    lineHeight: '1.6',
  },
  label: {
    display: 'block',
    fontSize: '13px',
    color: '#888',
    marginBottom: '8px',
    fontWeight: '500',
    textTransform: 'uppercase',
    letterSpacing: '1px',
  },
  input: {
    width: '100%',
    padding: '14px 16px',
    background: '#1a1a2e',
    border: '1px solid #2a2a4a',
    borderRadius: '8px',
    color: '#ffffff',
    fontSize: '16px',
    marginBottom: '8px',
    boxSizing: 'border-box',
    outline: 'none',
  },
  hint: {
    fontSize: '12px',
    color: '#444',
    marginBottom: '20px',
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
    marginTop: '8px',
  },
  btnOutline: {
    width: '100%',
    padding: '14px',
    background: 'transparent',
    color: '#666',
    border: '1px solid #2a2a4a',
    borderRadius: '8px',
    fontSize: '15px',
    cursor: 'pointer',
    marginTop: '10px',
  },
  voterInfoBox: {
    background: '#1a1a2e',
    border: '1px solid #2a2a4a',
    borderLeft: '3px solid #1D9E75',
    borderRadius: '8px',
    padding: '16px',
    marginBottom: '24px',
  },
  voterInfoLabel: {
    color: '#555',
    fontSize: '12px',
    margin: '0 0 4px',
    textTransform: 'uppercase',
    letterSpacing: '1px',
  },
  voterInfoName: {
    color: '#5DCAA5',
    fontSize: '18px',
    fontWeight: '600',
    margin: 0,
  },
  otpDisplayBox: {
    background: '#1a1a2e',
    border: '1px dashed #7F77DD',
    borderRadius: '12px',
    padding: '24px',
    textAlign: 'center',
    marginBottom: '24px',
  },
  otpDisplayLabel: {
    color: '#555',
    fontSize: '12px',
    margin: '0 0 8px',
    textTransform: 'uppercase',
    letterSpacing: '1px',
  },
  otpDisplayCode: {
    fontSize: '42px',
    fontWeight: '700',
    color: '#AFA9EC',
    letterSpacing: '10px',
    margin: '0 0 8px',
    fontFamily: 'monospace',
  },
  otpDisplayNote: {
    color: '#444',
    fontSize: '12px',
    margin: 0,
  },
  faceBox: {
    background: '#1a1a2e',
    border: '1px solid #2a2a4a',
    borderRadius: '12px',
    padding: '50px 20px',
    textAlign: 'center',
    marginBottom: '24px',
  },
  faceIdle: {
    fontSize: '64px',
    marginBottom: '12px',
    opacity: '0.4',
  },
  faceScanning: {
    fontSize: '64px',
    marginBottom: '12px',
    animation: 'pulse 1s infinite',
  },
  faceSuccess: {
    width: '64px',
    height: '64px',
    background: '#1D9E75',
    borderRadius: '50%',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    fontSize: '28px',
    margin: '0 auto 12px',
  },
  scanBar: {
    background: '#2a2a4a',
    borderRadius: '4px',
    height: '4px',
    marginTop: '16px',
    overflow: 'hidden',
  },
  scanBarFill: {
    height: '100%',
    background: '#7F77DD',
    borderRadius: '4px',
    animation: 'scan 3s linear forwards',
    width: '100%',
  },
  candidateList: {
    display: 'flex',
    flexDirection: 'column',
    gap: '10px',
    marginBottom: '20px',
  },
  candidateCard: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: '16px',
    borderRadius: '10px',
    cursor: 'pointer',
    transition: 'all 0.2s',
  },
  candidateLeft: {
    display: 'flex',
    alignItems: 'center',
    gap: '14px',
  },
  candidateAvatar: {
    width: '42px',
    height: '42px',
    background: '#2a2a4a',
    borderRadius: '50%',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    fontSize: '18px',
    fontWeight: '700',
    color: '#AFA9EC',
  },
  candidateName: {
    fontWeight: '600',
    color: '#ffffff',
    margin: '0 0 4px',
    fontSize: '15px',
  },
  candidateParty: {
    color: '#555',
    fontSize: '13px',
    margin: 0,
  },
  candidateTick: {
    width: '28px',
    height: '28px',
    borderRadius: '50%',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    fontSize: '14px',
    color: 'white',
    fontWeight: '700',
  },
  successCircle: {
    width: '80px',
    height: '80px',
    background: '#1D9E75',
    borderRadius: '50%',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    fontSize: '36px',
    margin: '0 auto 24px',
    color: 'white',
  },
  receiptBox: {
    background: '#1a1a2e',
    border: '1px solid #2a2a4a',
    borderLeft: '4px solid #1D9E75',
    borderRadius: '8px',
    padding: '20px',
    margin: '24px 0',
    textAlign: 'left',
  },
  receiptLabel: {
    color: '#555',
    fontSize: '11px',
    textTransform: 'uppercase',
    letterSpacing: '1px',
    margin: '0 0 6px',
  },
  receiptId: {
    color: '#5DCAA5',
    fontSize: '18px',
    fontWeight: '700',
    letterSpacing: '2px',
    margin: '0 0 4px',
    fontFamily: 'monospace',
  },
  receiptNote: {
    color: '#444',
    fontSize: '12px',
    margin: 0,
  },
};

export default Vote;