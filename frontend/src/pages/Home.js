import React from 'react';
import { useNavigate } from 'react-router-dom';

function Home() {
  const navigate = useNavigate();

  return (
    <div style={styles.container}>

      {/* Header Bar */}
      <div style={styles.headerBar}>
  <div style={styles.headerLeft}>
    <span style={styles.headerLogo}>🗳️ DigiVote India</span>
    <span style={styles.headerDivider}>|</span>
    <span style={styles.headerSub}>Election Commission of India</span>
  </div>
  <div style={styles.headerRight}>
    <span style={styles.headerWelcome}>
      👤 {localStorage.getItem('userName')}
    </span>
    <button style={styles.logoutBtn} onClick={() => {
      localStorage.removeItem('userToken');
      localStorage.removeItem('userName');
      localStorage.removeItem('userEmail');
      navigate('/');
    }}>
      Logout
    </button>
  </div>
</div>

      {/* Announcement Bar */}
      <div style={styles.announcementBar}>
        📢 &nbsp; Voting is open · Use your Aadhaar to verify and cast your vote securely
      </div>

      {/* Hero */}
      <div style={styles.hero}>
        <div style={styles.heroBadge}>🇮🇳 &nbsp; Lok Sabha General Election 2026</div>
        <h1 style={styles.heroTitle}>Your Vote.<br />Your Voice.<br />Your Future.</h1>
        <p style={styles.heroSubtitle}>
          India's first Aadhaar-based secure digital voting platform — transparent, tamper-proof, and accessible to every citizen.
        </p>
       <div style={styles.heroButtons}>
        <button style={styles.heroBtnPrimary} onClick={() => navigate('/vote')}>
          Cast Your Vote
        </button>
        <button style={styles.heroBtnSecondary} onClick={() => navigate('/announcements')}>
          📢 Announcements
        </button>
        <button style={styles.heroBtnSecondary} onClick={() => navigate('/schedule')}>
          📅 Election Schedule
        </button>
        <button style={styles.heroBtnSecondary} onClick={() => navigate('/complaints')}>
          📝 Complaints
        </button>
        <button style={styles.heroBtnSecondary} onClick={() => navigate('/profile')}>
          👤 My Profile
        </button>
       </div>
      </div>

      {/* Quote */}
      <div style={styles.quoteSection}>
        <div style={styles.quoteCard}>
          <div style={styles.quoteMark}>"</div>
          <p style={styles.quoteText}>
            The vote is the most powerful nonviolent tool we have.
          </p>
          <p style={styles.quoteAuthor}>— John Lewis</p>
        </div>
        <div style={styles.quoteCard}>
          <div style={styles.quoteMark}>"</div>
          <p style={styles.quoteText}>
            Democracy is not just the right to vote, it is the right to live in dignity.
          </p>
          <p style={styles.quoteAuthor}>— Naomi Klein</p>
        </div>
        <div style={styles.quoteCard}>
          <div style={styles.quoteMark}>"</div>
          <p style={styles.quoteText}>
            Let us pick up our books and our pens. They are our most powerful weapons.
          </p>
          <p style={styles.quoteAuthor}>— Malala Yousafzai</p>
        </div>
      </div>

      {/* Stats Bar */}
      <div style={styles.statsBar}>
        <div style={styles.statItem}>
          <span style={styles.statNumber}>950M+</span>
          <span style={styles.statLabel}>Registered Voters</span>
        </div>
        <div style={styles.statDivider} />
        <div style={styles.statItem}>
          <span style={styles.statNumber}>543</span>
          <span style={styles.statLabel}>Lok Sabha Seats</span>
        </div>
        <div style={styles.statDivider} />
        <div style={styles.statItem}>
          <span style={styles.statNumber}>28</span>
          <span style={styles.statLabel}>States & UTs</span>
        </div>
        <div style={styles.statDivider} />
        <div style={styles.statItem}>
          <span style={styles.statNumber}>100%</span>
          <span style={styles.statLabel}>Aadhaar Secured</span>
        </div>
      </div>

      {/* About Democracy Section */}
      <div style={styles.section}>
        <div style={styles.sectionInner}>
          <div style={styles.sectionTag}>About Democracy</div>
          <h2 style={styles.sectionTitle}>Why Every Vote Matters</h2>
          <p style={styles.sectionText}>
            India is the world's largest democracy, home to over 1.4 billion people. Every five years,
            citizens exercise their fundamental right to choose their representatives through free and
            fair elections. Your single vote contributes to shaping the future of the nation — from
            economic policy and education to healthcare and national security.
          </p>
          <p style={styles.sectionText}>
            Article 326 of the Constitution of India guarantees the right to vote to every citizen
            above the age of 18. This right is not just a privilege — it is a responsibility. DigiVote
            India makes exercising that responsibility easier, faster, and more secure than ever before.
          </p>
        </div>
        <div style={styles.constitutionBox}>
          <p style={styles.constitutionLabel}>Article 326 — Constitution of India</p>
          <p style={styles.constitutionText}>
            "The elections to the House of the People and to the Legislative Assembly of every State
            shall be on the basis of adult suffrage; that is to say, every person who is a citizen of
            India and who is not less than eighteen years of age... shall be entitled to be registered
            as a voter."
          </p>
        </div>
      </div>

      {/* How It Works */}
      <div style={styles.howSection}>
        <div style={{...styles.sectionTag, textAlign:'center', marginBottom:'12px'}}>How It Works</div>
        <h2 style={{...styles.sectionTitle, textAlign:'center', marginBottom:'40px'}}>
          5 Simple Steps to Cast Your Vote
        </h2>
        <div style={styles.stepsRow}>
          {[
            { step:'01', icon:'🪪', title:'Aadhaar Verification', desc:'Enter your 12-digit Aadhaar number. The system verifies your identity against the voter database.' },
            { step:'02', icon:'🗂️', title:'Voter ID Check', desc:'Enter your EPIC number. The system cross-checks it with your Aadhaar to confirm your constituency.' },
            { step:'03', icon:'📱', title:'OTP Verification', desc:'A one-time password is generated and displayed. Enter it to confirm your mobile identity.' },
            { step:'04', icon:'📷', title:'Face Recognition', desc:'A quick biometric face scan ensures you are physically present and prevents impersonation.' },
            { step:'05', icon:'🗳️', title:'Cast Your Vote', desc:'Select your candidate and submit. You will receive a unique reference ID as proof of voting.' },
          ].map((s, i) => (
            <div key={i} style={styles.stepCard}>
              <div style={styles.stepNumber}>{s.step}</div>
              <div style={styles.stepIcon}>{s.icon}</div>
              <h3 style={styles.stepTitle}>{s.title}</h3>
              <p style={styles.stepDesc}>{s.desc}</p>
            </div>
          ))}
        </div>
      </div>

      

      {/* Security Section */}
      <div style={styles.securitySection}>
        <h2 style={{...styles.sectionTitle, textAlign:'center', marginBottom:'8px'}}>
          Built for Security
        </h2>
        <p style={{color:'#555', textAlign:'center', marginBottom:'36px', fontSize:'14px'}}>
          Every layer of DigiVote is designed to prevent fraud and ensure integrity
        </p>
        <div style={styles.securityGrid}>
          {[
            { icon:'🔐', title:'Aadhaar Authentication', desc:'Every voter is verified against the UIDAI Aadhaar database before proceeding.' },
            { icon:'🔒', title:'One Person One Vote', desc:'Once a voter casts their ballot, the system permanently marks them as voted in the database.' },
            { icon:'📋', title:'Full Audit Trail', desc:'Every action is logged with a timestamp. Admins can review the complete voting history.' },
            { icon:'🧬', title:'Biometric Face Scan', desc:'Live face recognition ensures the person voting is physically present at the terminal.' },
            { icon:'🛡️', title:'JWT Authentication', desc:'Admin sessions are secured with industry-standard JSON Web Tokens with 8-hour expiry.' },
            { icon:'🗄️', title:'PostgreSQL Database', desc:'Votes are stored in an encrypted relational database with referential integrity constraints.' },
          ].map((f, i) => (
            <div key={i} style={styles.securityCard}>
              <span style={styles.securityCardIcon}>{f.icon}</span>
              <h3 style={styles.securityCardTitle}>{f.title}</h3>
              <p style={styles.securityCardDesc}>{f.desc}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Bottom CTA */}
      <div style={styles.ctaSection}>
        <h2 style={styles.ctaTitle}>Ready to Vote?</h2>
        <p style={styles.ctaText}>
          Have your Aadhaar number and Voter ID ready. The process takes less than 2 minutes.
        </p>
        <button style={styles.ctaBtn} onClick={() => navigate('/vote')}>
          Cast Your Vote Now
        </button>
      </div>

      {/* Footer */}
      <div style={styles.footer}>
        <div style={styles.footerTop}>
          <div style={styles.footerBrand}>
            <span style={styles.footerLogo}>🗳️ DigiVote India</span>
            <p style={styles.footerBrandText}>
              An initiative to bring secure, transparent, and accessible voting to every Indian citizen.
            </p>
          </div>
          <div style={styles.footerLinks}>
            <p style={styles.footerLinkTitle}>Quick Links</p>
            <p style={styles.footerLink} onClick={() => navigate('/vote')}>Cast Vote</p>
            <p style={styles.footerLink} onClick={() => navigate('/results')}>Live Results</p>
            <p style={styles.footerLink} onClick={() => navigate('/admin')}>Admin Login</p>
          </div>
          <div style={styles.footerLinks}>
            <p style={styles.footerLinkTitle}>Legal</p>
            <p style={styles.footerLink}>Privacy Policy</p>
            <p style={styles.footerLink}>Terms of Use</p>
            <p style={styles.footerLink}>Accessibility</p>
          </div>
        </div>
        <div style={styles.footerBottom}>
          <p style={styles.footerBottomText}>
            © 2026 DigiVote India · Election Commission of India · Built with Node.js, React & PostgreSQL
          </p>
        </div>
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
  headerBar: {
    background: '#16213e',
    padding: '14px 40px',
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    borderBottom: '1px solid #2a2a4a',
  },
  headerLeft: {
    display: 'flex',
    alignItems: 'center',
    gap: '12px',
  },
  headerLogo: {
    color: '#AFA9EC',
    fontSize: '18px',
    fontWeight: '600',
  },
  headerDivider: {
    color: '#2a2a4a',
    fontSize: '18px',
  },
  headerSub: {
    color: '#555',
    fontSize: '13px',
  },
  headerTag: {
    color: '#555',
    fontSize: '12px',
    background: '#1a1a2e',
    padding: '4px 12px',
    borderRadius: '20px',
    border: '1px solid #2a2a4a',
  },
  announcementBar: {
    background: '#0f3460',
    color: '#AFA9EC',
    fontSize: '13px',
    padding: '10px 40px',
    textAlign: 'center',
    borderBottom: '1px solid #2a2a4a',
    letterSpacing: '0.3px',
  },
  hero: {
    padding: '90px 40px 70px',
    textAlign: 'center',
  },
  heroBadge: {
    display: 'inline-block',
    background: '#16213e',
    border: '1px solid #2a2a4a',
    color: '#7F77DD',
    fontSize: '12px',
    padding: '6px 20px',
    borderRadius: '20px',
    marginBottom: '28px',
    letterSpacing: '1.5px',
    textTransform: 'uppercase',
  },
  heroTitle: {
    fontSize: '56px',
    fontWeight: '700',
    color: '#ffffff',
    lineHeight: '1.15',
    margin: '0 0 24px',
  },
  heroSubtitle: {
    fontSize: '17px',
    color: '#666',
    maxWidth: '520px',
    margin: '0 auto 40px',
    lineHeight: '1.7',
  },
  heroButtons: {
    display: 'flex',
    gap: '16px',
    justifyContent: 'center',
    flexWrap: 'wrap',
  },
  heroBtnPrimary: {
    background: '#7F77DD',
    color: 'white',
    border: 'none',
    padding: '14px 36px',
    borderRadius: '8px',
    fontSize: '16px',
    fontWeight: '600',
    cursor: 'pointer',
  },
  heroBtnSecondary: {
    background: 'transparent',
    color: '#5DCAA5',
    border: '1px solid #1D9E75',
    padding: '14px 36px',
    borderRadius: '8px',
    fontSize: '16px',
    cursor: 'pointer',
  },
  quoteSection: {
    display: 'flex',
    gap: '20px',
    padding: '0 60px 60px',
    flexWrap: 'wrap',
    justifyContent: 'center',
  },
  quoteCard: {
    background: '#16213e',
    border: '1px solid #2a2a4a',
    borderRadius: '12px',
    padding: '28px',
    width: '280px',
    position: 'relative',
  },
  quoteMark: {
    fontSize: '60px',
    color: '#7F77DD',
    lineHeight: '1',
    marginBottom: '8px',
    fontFamily: 'Georgia, serif',
  },
  quoteText: {
    color: '#aaa',
    fontSize: '15px',
    lineHeight: '1.7',
    margin: '0 0 16px',
    fontStyle: 'italic',
  },
  quoteAuthor: {
    color: '#7F77DD',
    fontSize: '13px',
    margin: 0,
    fontWeight: '600',
  },
  statsBar: {
    background: '#16213e',
    borderTop: '1px solid #2a2a4a',
    borderBottom: '1px solid #2a2a4a',
    padding: '28px 40px',
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    gap: '50px',
    flexWrap: 'wrap',
  },
  statItem: {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    gap: '6px',
  },
  statNumber: {
    fontSize: '32px',
    fontWeight: '700',
    color: '#AFA9EC',
  },
  statLabel: {
    fontSize: '12px',
    color: '#555',
    textTransform: 'uppercase',
    letterSpacing: '1px',
  },
  statDivider: {
    width: '1px',
    height: '40px',
    background: '#2a2a4a',
  },
  section: {
    padding: '70px 80px',
    display: 'flex',
    gap: '60px',
    alignItems: 'flex-start',
    flexWrap: 'wrap',
  },
  sectionInner: {
    flex: 1,
    minWidth: '280px',
  },
  sectionTag: {
    color: '#7F77DD',
    fontSize: '12px',
    textTransform: 'uppercase',
    letterSpacing: '2px',
    marginBottom: '12px',
    fontWeight: '600',
  },
  sectionTitle: {
    fontSize: '32px',
    fontWeight: '700',
    color: '#ffffff',
    margin: '0 0 20px',
    lineHeight: '1.3',
  },
  sectionText: {
    color: '#666',
    fontSize: '15px',
    lineHeight: '1.8',
    marginBottom: '16px',
  },
  constitutionBox: {
    flex: 1,
    minWidth: '280px',
    background: '#16213e',
    border: '1px solid #2a2a4a',
    borderLeft: '4px solid #7F77DD',
    borderRadius: '8px',
    padding: '28px',
  },
  constitutionLabel: {
    color: '#7F77DD',
    fontSize: '12px',
    fontWeight: '600',
    textTransform: 'uppercase',
    letterSpacing: '1px',
    margin: '0 0 12px',
  },
  constitutionText: {
    color: '#888',
    fontSize: '14px',
    lineHeight: '1.8',
    fontStyle: 'italic',
    margin: 0,
  },
  howSection: {
    padding: '70px 60px',
    background: '#16213e',
    borderTop: '1px solid #2a2a4a',
    borderBottom: '1px solid #2a2a4a',
  },
  stepsRow: {
    display: 'flex',
    gap: '16px',
    flexWrap: 'wrap',
    justifyContent: 'center',
  },
  stepCard: {
    background: '#1a1a2e',
    border: '1px solid #2a2a4a',
    borderRadius: '12px',
    padding: '24px 20px',
    width: '180px',
    textAlign: 'center',
  },
  stepNumber: {
    fontSize: '12px',
    fontWeight: '700',
    color: '#7F77DD',
    letterSpacing: '2px',
    marginBottom: '12px',
  },
  stepIcon: {
    fontSize: '28px',
    marginBottom: '12px',
  },
  stepTitle: {
    fontSize: '14px',
    fontWeight: '600',
    color: '#ffffff',
    margin: '0 0 8px',
  },
  stepDesc: {
    fontSize: '12px',
    color: '#555',
    lineHeight: '1.6',
    margin: 0,
  },
  cardRow: {
    display: 'flex',
    gap: '24px',
    padding: '70px 60px',
    justifyContent: 'center',
    flexWrap: 'wrap',
  },
  card: {
    background: '#16213e',
    border: '1px solid #2a2a4a',
    borderRadius: '16px',
    padding: '32px 28px',
    width: '280px',
    cursor: 'pointer',
    position: 'relative',
    overflow: 'hidden',
  },
  cardAccent: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    height: '3px',
  },
  cardIcon: {
    fontSize: '28px',
    display: 'block',
    marginBottom: '16px',
  },
  cardTitle: {
    fontSize: '20px',
    fontWeight: '600',
    color: '#ffffff',
    margin: '0 0 12px',
  },
  cardText: {
    fontSize: '14px',
    color: '#555',
    lineHeight: '1.6',
    margin: '0 0 24px',
  },
  cardBtn: {
    fontSize: '14px',
    fontWeight: '600',
    letterSpacing: '0.5px',
  },
  securitySection: {
    padding: '70px 60px',
    background: '#16213e',
    borderTop: '1px solid #2a2a4a',
  },
  securityGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(3, 1fr)',
    gap: '20px',
    maxWidth: '900px',
    margin: '0 auto',
  },
  securityCard: {
    background: '#1a1a2e',
    border: '1px solid #2a2a4a',
    borderRadius: '12px',
    padding: '24px',
  },
  securityCardIcon: {
    fontSize: '24px',
    display: 'block',
    marginBottom: '12px',
  },
  securityCardTitle: {
    fontSize: '15px',
    fontWeight: '600',
    color: '#ffffff',
    margin: '0 0 8px',
  },
  securityCardDesc: {
    fontSize: '13px',
    color: '#555',
    lineHeight: '1.6',
    margin: 0,
  },
  ctaSection: {
    padding: '80px 40px',
    textAlign: 'center',
  },
  ctaTitle: {
    fontSize: '36px',
    fontWeight: '700',
    color: '#ffffff',
    margin: '0 0 16px',
  },
  ctaText: {
    color: '#666',
    fontSize: '16px',
    marginBottom: '36px',
  },
  ctaBtn: {
    background: '#7F77DD',
    color: 'white',
    border: 'none',
    padding: '16px 48px',
    borderRadius: '8px',
    fontSize: '17px',
    fontWeight: '600',
    cursor: 'pointer',
  },
  footer: {
    background: '#16213e',
    borderTop: '1px solid #2a2a4a',
  },
  footerTop: {
    padding: '50px 80px',
    display: 'flex',
    gap: '60px',
    flexWrap: 'wrap',
  },
  footerBrand: {
    flex: 2,
    minWidth: '220px',
  },
  footerLogo: {
    color: '#AFA9EC',
    fontSize: '18px',
    fontWeight: '600',
    display: 'block',
    marginBottom: '12px',
  },
  footerBrandText: {
    color: '#444',
    fontSize: '13px',
    lineHeight: '1.7',
    margin: 0,
    maxWidth: '300px',
  },
  footerLinks: {
    flex: 1,
    minWidth: '120px',
  },
  footerLinkTitle: {
    color: '#ffffff',
    fontSize: '13px',
    fontWeight: '600',
    marginBottom: '16px',
    textTransform: 'uppercase',
    letterSpacing: '1px',
  },
  footerLink: {
    color: '#444',
    fontSize: '13px',
    marginBottom: '10px',
    cursor: 'pointer',
  },
  footerBottom: {
    borderTop: '1px solid #2a2a4a',
    padding: '20px 80px',
    textAlign: 'center',
  },
footerBottomText: {
    color: '#333',
    fontSize: '12px',
    margin: 0,
  },
  headerRight: {
    display: 'flex',
    alignItems: 'center',
    gap: '16px',
  },
  headerWelcome: {
    color: '#555',
    fontSize: '13px',
  },
  logoutBtn: {
    padding: '8px 18px',
    background: 'transparent',
    color: '#555',
    border: '1px solid #2a2a4a',
    borderRadius: '6px',
    fontSize: '13px',
    cursor: 'pointer',
    fontFamily: "'Segoe UI', sans-serif",
  },
};

export default Home;