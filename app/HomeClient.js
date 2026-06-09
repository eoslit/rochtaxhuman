'use client'
import { useRouter } from 'next/navigation'
import { useState } from 'react'

const s = {
  page: { maxWidth: 1100, margin: '0 auto', padding: '0 40px' },
  btn: { padding: '12px 24px', borderRadius: 100, background: '#2563EB', color: '#fff', border: 'none', fontWeight: 600, fontSize: 14, cursor: 'pointer', display: 'inline-flex', alignItems: 'center', gap: 8 },
  pill: { display: 'inline-block', fontSize: 10, fontWeight: 700, letterSpacing: 0.5, padding: '3px 8px', borderRadius: 4, background: '#EFF6FF', color: '#1d4ed8', marginRight: 6 },
  pillGray: { display: 'inline-block', fontSize: 10, fontWeight: 700, letterSpacing: 0.5, padding: '3px 8px', borderRadius: 4, background: '#f3f4f6', color: '#6b7280', marginRight: 6 },
  card: { background: '#fff', border: '1px solid #e5e7eb', borderRadius: 12, padding: '20px', cursor: 'pointer', transition: 'border-color 0.15s' },
}

const DEMO_JOBS = [
  { id: '1', title: 'Lead Product Designer', location: 'London, UK', contract_type: 'FULL TIME', salary: '$10K-$15K', created_at: new Date().toISOString(), profiles: { company_name: 'Figma Inc.' } },
  { id: '2', title: 'Social Media Assistant', location: 'Remote', contract_type: 'FULL TIME', salary: '$5K-$8K', created_at: new Date().toISOString(), profiles: { company_name: 'Spotify' } },
  { id: '3', title: 'Full-Stack Developer', location: 'New York, USA', contract_type: 'FULL TIME', salary: '$15K-$20K', created_at: new Date().toISOString(), profiles: { company_name: 'Slack' } },
]

export default function HomeClient({ jobs }) {
  const router = useRouter()
  const [q, setQ] = useState('')
  const [loc, setLoc] = useState('')
  const displayJobs = jobs.length > 0 ? jobs : DEMO_JOBS

  const search = () => {
    const params = new URLSearchParams()
    if (q) params.set('q', q)
    if (loc) params.set('loc', loc)
    router.push(`/search?${params}`)
  }

  return (
    <>
      {/* Hero */}
      <div style={s.page}>
        <div style={{ paddingTop: 64, paddingBottom: 48 }}>
          <h1 style={{ fontSize: 52, fontWeight: 800, lineHeight: 1.1, letterSpacing: -2, marginBottom: 16 }}>
            Find work<br />that's worth it.
          </h1>
          <p style={{ color: '#6b7280', fontSize: 15, marginBottom: 32 }}>
            Make a career match where the people, perks<br />and values align with your needs.
          </p>

          {/* Search bar */}
          <div style={{ display: 'flex', background: '#fff', border: '1px solid #e5e7eb', borderRadius: 12, maxWidth: 580 }}>
            <div style={{ flex: 1, display: 'flex', alignItems: 'center', gap: 10, padding: '12px 16px', borderRight: '1px solid #e5e7eb' }}>
              <span style={{ color: '#9ca3af' }}>🔍</span>
              <input value={q} onChange={e => setQ(e.target.value)} placeholder="Search jobs or companies" style={{ border: 'none', outline: 'none', fontSize: 14, width: '100%' }} onKeyDown={e => e.key === 'Enter' && search()} />
            </div>
            <div style={{ flex: 1, display: 'flex', alignItems: 'center', gap: 10, padding: '12px 16px' }}>
              <span style={{ color: '#9ca3af' }}>📍</span>
              <input value={loc} onChange={e => setLoc(e.target.value)} placeholder="Country, city, state" style={{ border: 'none', outline: 'none', fontSize: 14, width: '100%' }} onKeyDown={e => e.key === 'Enter' && search()} />
            </div>
            <button onClick={search} style={{ ...s.btn, borderRadius: '0 10px 10px 0', margin: 0 }}>Search ›</button>
          </div>
        </div>

        {/* Explore Companies */}
        <div style={{ textAlign: 'center', padding: '48px 0' }}>
          <h2 style={{ fontSize: 32, fontWeight: 700, marginBottom: 12 }}>Explore Companies</h2>
          <p style={{ color: '#6b7280', fontSize: 14, maxWidth: 420, margin: '0 auto' }}>
            We think company culture is pretty important. We show you inside offices before you apply to make sure you'll love working there.
          </p>
        </div>
      </div>

      {/* Latest Jobs */}
      <div style={{ background: '#f9fafb', padding: '48px 0' }}>
        <div style={s.page}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 24 }}>
            <h2 style={{ fontSize: 28, fontWeight: 700 }}>Latest Jobs Post</h2>
            <button onClick={() => router.push('/search')} style={{ fontSize: 14, color: '#2563EB', background: 'none', border: 'none', cursor: 'pointer' }}>Browse All ↗</button>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 16 }}>
            {displayJobs.map(job => (
              <div key={job.id} style={s.card} onClick={() => router.push(`/search?job=${job.id}`)}>
                <div style={{ marginBottom: 10 }}>
                  <span style={s.pillGray}>{job.contract_type || 'FULL TIME'}</span>
                  <span style={s.pill}>{job.salary || '$10K-$15K'}</span>
                </div>
                <p style={{ fontWeight: 600, fontSize: 14, color: '#2563EB', marginBottom: 4 }}>{job.title}</p>
                <p style={{ fontSize: 12, color: '#6b7280', marginBottom: 10 }}>{job.profiles?.company_name || 'Company'}</p>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <span style={{ fontSize: 12, color: '#6b7280' }}>📍 {job.location || 'Remote'}</span>
                  <span style={{ fontSize: 12, color: '#2563EB' }}>More Details ↗</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </>
  )
}
