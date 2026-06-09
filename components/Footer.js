export default function Footer() {
  return (
    <footer style={{ background: '#1a1a2e', color: '#aaa', padding: '40px', marginTop: 80 }}>
      <div style={{ maxWidth: 1100, margin: '0 auto', display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 40 }}>
        <div>
          <p style={{ color: '#fff', fontWeight: 700, fontSize: 20, marginBottom: 12 }}>Rochtaxhuman</p>
          <p style={{ fontSize: 13, lineHeight: 1.6 }}>Find your next career opportunity and connect with like-minded individuals.</p>
        </div>
        <div>
          <p style={{ color: '#fff', fontWeight: 600, marginBottom: 16 }}>Help Links</p>
          {['About Us', 'Services', 'Privacy Policy', 'Terms & Condition'].map(l => (
            <p key={l} style={{ fontSize: 13, marginBottom: 8, cursor: 'pointer' }}>{l}</p>
          ))}
        </div>
        <div>
          <p style={{ color: '#fff', fontWeight: 600, marginBottom: 8 }}>Subscribe Our Newsletter</p>
          <p style={{ fontSize: 13, marginBottom: 16 }}>Get the freshest job news and articles delivered to your inbox every week.</p>
          <div style={{ display: 'flex', gap: 8 }}>
            <input placeholder="Email Address" style={{ flex: 1, padding: '10px 14px', borderRadius: 8, border: '1px solid #444', background: '#2a2a3e', color: '#fff', fontSize: 13, outline: 'none' }} />
            <button style={{ padding: '10px 16px', borderRadius: 8, background: '#2563EB', color: '#fff', border: 'none', cursor: 'pointer', fontSize: 13, fontWeight: 600 }}>Submit</button>
          </div>
        </div>
      </div>
      <div style={{ maxWidth: 1100, margin: '24px auto 0', borderTop: '1px solid #333', paddingTop: 16, fontSize: 12, color: '#555' }}>© 2025</div>
    </footer>
  )
}
