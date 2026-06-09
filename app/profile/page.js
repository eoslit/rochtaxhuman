'use client'
import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import { createClient } from '../../lib/supabase-browser'
import Nav from '../../components/Nav'

const s = {
  page: { maxWidth: 900, margin: '0 auto', padding: '40px 24px' },
  card: { background: '#fff', border: '1px solid #e5e7eb', borderRadius: 12, padding: 20, marginBottom: 12 },
  btn: { padding: '10px 20px', borderRadius: 100, background: '#fff', color: '#111', border: '1px solid #ddd', fontWeight: 500, fontSize: 14, cursor: 'pointer', display: 'inline-flex', alignItems: 'center', gap: 8 },
}

export default function ProfilePage() {
  const router = useRouter()
  const supabase = createClient()
  const [tab, setTab] = useState('jobs')
  const [user, setUser] = useState(null)
  const [profile, setProfile] = useState(null)
  const [applications, setApplications] = useState([])
  const [favorites, setFavorites] = useState([])

  useEffect(() => {
    const load = async () => {
      const { data: { user } } = await supabase.auth.getUser()
      if (!user) { router.push('/login'); return }
      setUser(user)

      const { data: prof } = await supabase.from('profiles').select('*').eq('id', user.id).single()
      setProfile(prof)

      const { data: apps } = await supabase
        .from('applications')
        .select('*, jobs(title, location, profiles(company_name))')
        .eq('candidate_id', user.id)
        .order('created_at', { ascending: false })
      setApplications(apps || [])

      const { data: favs } = await supabase
        .from('favorites')
        .select('*, jobs(title, location, profiles(company_name))')
        .eq('candidate_id', user.id)
      setFavorites(favs || [])
    }
    load()
  }, [])

  if (!user) return null

  return (
    <>
      <Nav />
      <div style={s.page}>
        <div style={{ textAlign: 'right', marginBottom: 24 }}>
          <button style={{ fontSize: 13, background: 'none', border: 'none', cursor: 'pointer', color: '#6b7280' }}>Editar ✏️</button>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: '200px 1fr', gap: 40 }}>
          {/* Sidebar */}
          <div>
            {['Profile', 'Jobs', 'Favorites'].map(t => (
              <button key={t} onClick={() => setTab(t.toLowerCase())} style={{ display: 'block', width: '100%', textAlign: 'left', padding: '12px 0', fontSize: 15, fontWeight: tab === t.toLowerCase() ? 700 : 400, color: tab === t.toLowerCase() ? '#111' : '#6b7280', background: 'none', border: 'none', borderBottom: '1px solid #e5e7eb', cursor: 'pointer' }}>{t}</button>
            ))}
          </div>

          {/* Content */}
          <div>
            {tab === 'profile' && (
              <div style={s.card}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 16, marginBottom: 20 }}>
                  <div style={{ width: 64, height: 64, borderRadius: '50%', background: '#dbeafe', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 24 }}>👤</div>
                  <div>
                    <p style={{ fontWeight: 700, fontSize: 18 }}>{profile?.name || 'Tu nombre'}</p>
                    <p style={{ fontSize: 13, color: '#6b7280' }}>{user?.email}</p>
                  </div>
                </div>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 }}>
                  {[['Nombre', profile?.name || '—'], ['Apellido', profile?.lastname || '—'], ['Teléfono', profile?.phone || '—'], ['País', profile?.country || '—']].map(([l, v]) => (
                    <div key={l}>
                      <p style={{ fontSize: 12, color: '#6b7280', marginBottom: 4 }}>{l}</p>
                      <p style={{ fontSize: 14, fontWeight: 500 }}>{v}</p>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {tab === 'jobs' && (
              <div>
                <h2 style={{ fontSize: 28, fontWeight: 700, marginBottom: 8 }}>My Jobs</h2>
                <p style={{ color: '#6b7280', fontSize: 14, marginBottom: 24 }}>You won't be able to make any changes after submitting your application.</p>
                {applications.length === 0
                  ? <p style={{ color: '#9ca3af' }}>No has aplicado a ningún trabajo aún.</p>
                  : applications.map(app => (
                    <div key={app.id} style={s.card}>
                      <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                        <div>
                          <p style={{ fontWeight: 600, marginBottom: 4 }}>{app.jobs?.title}</p>
                          <p style={{ fontSize: 13, color: '#6b7280' }}>{app.jobs?.profiles?.company_name}</p>
                          <p style={{ fontSize: 13, color: '#6b7280' }}>{app.jobs?.location}</p>
                          <p style={{ fontSize: 12, color: '#9ca3af', marginTop: 8 }}>Solicitado el {new Date(app.created_at).toLocaleDateString()}</p>
                        </div>
                        <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                          <span style={{ fontSize: 12, background: '#f0fdf4', color: '#16a34a', padding: '4px 10px', borderRadius: 20 }}>{app.status === 'sent' ? 'Request sent' : app.status}</span>
                        </div>
                      </div>
                    </div>
                  ))
                }
                <button onClick={() => router.push('/search')} style={{ ...s.btn, marginTop: 16 }}>Back to searching for jobs ›</button>
              </div>
            )}

            {tab === 'favorites' && (
              <div>
                <h2 style={{ fontSize: 28, fontWeight: 700, marginBottom: 24 }}>Favorites</h2>
                {favorites.length === 0
                  ? <p style={{ color: '#9ca3af' }}>No tienes ofertas guardadas aún.</p>
                  : favorites.map(fav => (
                    <div key={fav.id} style={s.card}>
                      <p style={{ fontWeight: 600 }}>{fav.jobs?.title}</p>
                      <p style={{ fontSize: 13, color: '#6b7280' }}>{fav.jobs?.profiles?.company_name} · {fav.jobs?.location}</p>
                    </div>
                  ))
                }
              </div>
            )}
          </div>
        </div>
      </div>
    </>
  )
}
