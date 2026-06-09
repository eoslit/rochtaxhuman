'use client'
import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { createClient } from '../../lib/supabase-browser'
import Nav from '../../components/Nav'

const s = {
  page: { maxWidth: 480, margin: '60px auto', padding: '0 24px' },
  h1: { fontSize: 36, fontWeight: 800, textAlign: 'center', marginBottom: 8, letterSpacing: -1 },
  sub: { textAlign: 'center', color: '#6b7280', marginBottom: 32, fontSize: 14 },
  label: { display: 'block', fontSize: 13, fontWeight: 500, marginBottom: 6 },
  input: { width: '100%', padding: '12px 16px', borderRadius: 8, border: '1px solid #e5e7eb', fontSize: 14, outline: 'none', marginBottom: 16 },
  btnFull: { width: '100%', padding: 14, borderRadius: 100, background: '#2563EB', color: '#fff', border: 'none', fontWeight: 600, fontSize: 15, cursor: 'pointer', display: 'flex', justifyContent: 'space-between', alignItems: 'center' },
  btnOutline: { width: '100%', padding: '13px 20px', borderRadius: 100, background: '#fff', color: '#111', border: '1px solid #ddd', fontWeight: 500, fontSize: 14, cursor: 'pointer', display: 'flex', justifyContent: 'space-between', marginBottom: 12 },
  divider: { textAlign: 'center', color: '#9ca3af', fontSize: 13, margin: '16px 0' },
  error: { background: '#fef2f2', color: '#dc2626', borderRadius: 8, padding: '10px 14px', fontSize: 13, marginBottom: 16 },
  success: { background: '#f0fdf4', color: '#16a34a', borderRadius: 8, padding: '10px 14px', fontSize: 13, marginBottom: 16 },
}

export default function LoginPage() {
  const router = useRouter()
  const supabase = createClient()

  const [step, setStep] = useState('email') // email | otp
  const [email, setEmail] = useState('')
  const [otp, setOtp] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [msg, setMsg] = useState('')

  // PASO 1 — Enviar OTP al email
  const sendOtp = async () => {
    if (!email) return
    setLoading(true); setError('')
    const { error } = await supabase.auth.signInWithOtp({
      email,
      options: {
        // Si el usuario no existe, Supabase lo crea automáticamente
        shouldCreateUser: true,
      },
    })
    setLoading(false)
    if (error) { setError(error.message); return }
    setMsg(`Código enviado a ${email}`)
    setStep('otp')
  }

  // PASO 2 — Verificar el código de 6 dígitos
  const verifyOtp = async () => {
    if (!otp) return
    setLoading(true); setError('')
    const { error } = await supabase.auth.verifyOtp({
      email,
      token: otp,
      type: 'email',
    })
    setLoading(false)
    if (error) { setError('Código incorrecto o expirado. Inténtalo de nuevo.'); return }
    // Redirige al home tras login exitoso
    router.push('/')
    router.refresh()
  }

  // Login social (descomenta cuando configures OAuth en Supabase Dashboard)
  // const signInWith = async (provider) => {
  //   await supabase.auth.signInWithOAuth({
  //     provider,
  //     options: { redirectTo: `${window.location.origin}/` },
  //   })
  // }

  if (step === 'otp') {
    return (
      <>
        <Nav />
        <div style={s.page}>
          <h1 style={s.h1}>Crea tu cuenta</h1>
          <p style={s.sub}>
            Hemos enviado un código de 6 dígitos a <strong>{email}</strong>.<br />
            Expira en 10 minutos.
          </p>

          {msg && <div style={s.success}>✓ {msg}</div>}
          {error && <div style={s.error}>{error}</div>}

          <label style={s.label}>Introduce el código</label>
          <input
            value={otp}
            onChange={e => setOtp(e.target.value)}
            style={s.input}
            placeholder="123456"
            maxLength={6}
            inputMode="numeric"
            autoFocus
          />

          <button onClick={verifyOtp} disabled={loading} style={s.btnFull}>
            <span>{loading ? 'Verificando...' : 'Continuar'}</span>
            <span>›</span>
          </button>

          <p style={{ fontSize: 13, color: '#6b7280', marginTop: 20, textAlign: 'center' }}>
            ¿No recibiste el código?{' '}
            <span
              onClick={() => { setStep('email'); setError('') }}
              style={{ color: '#2563EB', cursor: 'pointer', fontWeight: 600 }}
            >
              Reenviar
            </span>
          </p>
        </div>
      </>
    )
  }

  return (
    <>
      <Nav />
      <div style={s.page}>
        <h1 style={s.h1}>¿Listo para el siguiente paso?</h1>
        <p style={s.sub}>Crea una cuenta o inicia sesión.</p>

        {/* Social login — actívalos en Supabase Dashboard → Authentication → Providers */}
        {/* {[
          { provider: 'google',   label: 'GMAIL',    icon: '🔴' },
          { provider: 'linkedin', label: 'LINKEDIN',  icon: '🔵' },
          { provider: 'facebook', label: 'FACEBOOK', icon: '🔷' },
        ].map(({ provider, label, icon }) => (
          <button key={provider} onClick={() => signInWith(provider)} style={s.btnOutline}>
            <span style={{ fontWeight: 600, letterSpacing: 0.5 }}>{icon} {label}</span>
            <span>›</span>
          </button>
        ))} */}

        <div style={s.divider}>o</div>

        {error && <div style={s.error}>{error}</div>}

        <label style={s.label}>Email</label>
        <input
          value={email}
          onChange={e => setEmail(e.target.value)}
          type="email"
          style={s.input}
          placeholder="tu@email.com"
          onKeyDown={e => e.key === 'Enter' && sendOtp()}
          autoFocus
        />

        <button onClick={sendOtp} disabled={loading} style={s.btnFull}>
          <span>{loading ? 'Enviando...' : 'Continuar'}</span>
          <span>›</span>
        </button>

        <p style={{ fontSize: 12, color: '#6b7280', lineHeight: 1.7, marginTop: 16, textAlign: 'center' }}>
          Al registrarte, aceptas nuestros{' '}
          <span style={{ textDecoration: 'underline' }}>Términos de uso</span> y{' '}
          <span style={{ textDecoration: 'underline' }}>Política de privacidad</span>.
        </p>
      </div>
    </>
  )
}
