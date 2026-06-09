'use client'
import { useRouter, usePathname } from 'next/navigation'
import { createClient } from '../lib/supabase-browser'
import { useEffect, useState } from 'react'

export default function Nav() {
  const router = useRouter()
  const pathname = usePathname()
  const supabase = createClient()
  const [user, setUser] = useState(null)

  useEffect(() => {
    supabase.auth.getUser().then(({ data }) => setUser(data.user))
    const { data: listener } = supabase.auth.onAuthStateChange((_e, session) => {
      setUser(session?.user ?? null)
    })
    return () => listener.subscription.unsubscribe()
  }, [])

  const signOut = async () => {
    await supabase.auth.signOut()
    router.push('/')
  }

  const isEnterprises = pathname?.startsWith('/enterprises') || pathname?.startsWith('/create-job')

  return (
    <nav style={{
      display: 'flex', alignItems: 'center', justifyContent: 'space-between',
      padding: '0 40px', height: 64, borderBottom: '1px solid #eee',
      background: '#fff', position: 'sticky', top: 0, zIndex: 100,
    }}>
      <span
        style={{ fontWeight: 700, fontSize: 16, letterSpacing: -0.5, cursor: 'pointer' }}
        onClick={() => router.push('/')}
      >
        Rochtaxhuman
      </span>

      <div style={{ display: 'flex', alignItems: 'center', gap: 20 }}>
        <button onClick={() => router.push('/')} style={linkStyle}>
          {isEnterprises ? 'Inicio' : 'Blog'}
        </button>

        {user ? (
          <>
            <button
              onClick={() => router.push('/profile')}
              style={{ width: 36, height: 36, borderRadius: '50%', background: '#EFF6FF', border: '1px solid #ddd', cursor: 'pointer', fontSize: 16 }}
            >
              👤
            </button>
            <button onClick={signOut} style={linkStyle}>Cerrar sesión</button>
          </>
        ) : (
          <button onClick={() => router.push('/login')} style={{ ...linkStyle, fontWeight: 600 }}>
            Sign in
          </button>
        )}

        <button
          onClick={() => router.push(isEnterprises ? '/' : '/enterprises')}
          style={btnOutline}
        >
          {isEnterprises ? 'Candidatos / Buscar Empleo' : 'Companies / Publish jobs'}
        </button>
      </div>
    </nav>
  )
}

const linkStyle = { fontSize: 14, color: '#444', background: 'none', border: 'none', cursor: 'pointer' }
const btnOutline = {
  fontSize: 13, fontWeight: 500, padding: '8px 16px', borderRadius: 8,
  border: '1px solid #ddd', background: '#fff', cursor: 'pointer',
}
