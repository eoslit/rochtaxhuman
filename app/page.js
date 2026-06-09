import { createClient } from '../lib/supabase-server'
import Nav from '../components/Nav'
import HomeClient from './HomeClient'
import Footer from '../components/Footer'

export default async function HomePage() {
  const supabase = createClient()

  // Traer los 6 últimos trabajos abiertos
  const { data: jobs } = await supabase
    .from('jobs')
    .select('*, profiles(company_name)')
    .eq('status', 'open')
    .order('created_at', { ascending: false })
    .limit(6)

  return (
    <>
      <Nav />
      <HomeClient jobs={jobs || []} />
      <Footer />
    </>
  )
}
