# Rochtaxhuman — Job Platform

Stack 100% gratuito: **Next.js 14 + Supabase + Vercel**

---

## 🚀 Puesta en marcha en 4 pasos

### 1. Supabase (base de datos + auth OTP)

1. Ve a [supabase.com](https://supabase.com) → crea cuenta gratis → "New project"
2. Pon nombre, contraseña (guárdala) y elige región (EU West para España)
3. Espera ~2 min a que arranque
4. Ve a **SQL Editor → New Query**, pega el contenido de `supabase/migrations/001_schema.sql` y pulsa **Run**
5. Ve a **Settings → API** y copia:
   - `Project URL` → es tu `NEXT_PUBLIC_SUPABASE_URL`
   - `anon public key` → es tu `NEXT_PUBLIC_SUPABASE_ANON_KEY`

#### Configurar OTP por email (ya viene activado por defecto ✅)
- **Authentication → Email Templates** — puedes personalizar el email que reciben los usuarios
- **Authentication → URL Configuration** → añade `http://localhost:3000` y tu dominio de producción en "Redirect URLs"

#### (Opcional) Login social
- **Authentication → Providers** → activa Google, LinkedIn, etc.
- Sigue las instrucciones de cada proveedor para obtener Client ID y Secret

---

### 2. Instalar y arrancar en local

```bash
# Clonar / entrar al directorio
cd rochtaxhuman

# Instalar dependencias
npm install

# Crear archivo de variables de entorno
cp .env.local.example .env.local
# → Edita .env.local con tus keys de Supabase

# Arrancar en desarrollo
npm run dev
# Abre http://localhost:3000
```

---

### 3. Desplegar en Vercel (gratis)

1. Sube el proyecto a GitHub (nuevo repo)
2. Ve a [vercel.com](https://vercel.com) → "Add New Project" → importa tu repo
3. En **Environment Variables** añade:
   - `NEXT_PUBLIC_SUPABASE_URL`
   - `NEXT_PUBLIC_SUPABASE_ANON_KEY`
4. Pulsa **Deploy** — en 2 minutos tienes tu URL pública

---

### 4. Dominio personalizado (opcional, gratis)

- En Vercel → tu proyecto → **Settings → Domains** → añade tu dominio
- Sigue las instrucciones DNS (apunta tu dominio a Vercel)

---

## 📁 Estructura del proyecto

```
rochtaxhuman/
├── app/
│   ├── page.js              # Home (Server Component)
│   ├── HomeClient.js        # Hero + job grid interactivo
│   ├── login/page.js        # Auth OTP real con Supabase
│   ├── search/page.js       # Búsqueda de trabajos + filtros
│   ├── profile/page.js      # Perfil candidato (Mis Jobs, Favoritos)
│   ├── enterprises/page.js  # Landing para empresas
│   └── create-job/page.js   # Formulario publicar oferta
├── components/
│   ├── Nav.js               # Navbar con estado de sesión
│   └── Footer.js
├── lib/
│   ├── supabase-browser.js  # Cliente para componentes client
│   └── supabase-server.js   # Cliente para Server Components
├── middleware.js             # Protege rutas privadas
├── supabase/
│   └── migrations/
│       └── 001_schema.sql   # Tablas + RLS policies
└── .env.local               # Keys (nunca subir a git)
```

---

## 🔒 Seguridad (ya configurada)

- **Row Level Security (RLS)** activo en todas las tablas
- Los usuarios solo ven/editan sus propios datos
- Las empresas solo ven candidaturas de sus ofertas
- El middleware protege `/profile` y `/create-job` sin sesión

---

## 📈 Límites del plan gratuito

| Servicio | Límite gratuito |
|----------|----------------|
| Supabase | 50.000 usuarios activos/mes, 500 MB DB, 5 GB storage |
| Vercel   | Proyectos ilimitados, 100 GB bandwidth/mes |
| Email OTP | 3 emails/hora por IP en desarrollo; sin límite en producción con SMTP propio |

### Cuando crezcas (SMTP propio gratuito):
En Supabase → **Settings → Auth → SMTP Settings** → conecta [Resend.com](https://resend.com) (3.000 emails/mes gratis) o [Brevo](https://brevo.com) (300/día gratis)

---

## 🛠 Próximas funcionalidades a desarrollar

- [ ] Search page con filtros y paginación
- [ ] Flujo completo de aplicación (subida CV a Supabase Storage)
- [ ] Panel de empresa (ver candidaturas, cambiar estado)
- [ ] Notificaciones por email al candidato
- [ ] Blog con MDX
