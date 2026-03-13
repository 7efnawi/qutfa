import { Sidebar } from '@/components/Sidebar'
import { getCollections } from '@/app/actions/collections'
import { createClient } from '@/utils/supabase/server'

export default async function DashboardLayout({
  children,
}: {
  children: React.ReactNode
}) {
  const collections = await getCollections()

  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()
  
  let profile = null
  if (user) {
    const { data } = await supabase.from('profiles').select('full_name, avatar_url').eq('id', user.id).single()
    profile = { ...data, email: user.email }
  }

  return (
    <div className="min-h-screen bg-transparent text-zinc-300 flex overflow-hidden font-sans relative selection:bg-zinc-800 selection:text-white">
      {/* Abstract Background Elements (Liquid Glass Effect) */}
      {/* Kept here just in case, though the global LiquidBackground is active */}
      <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-blue-500/10 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-[-10%] right-[-5%] w-[30%] h-[50%] bg-zinc-600/20 rounded-full blur-[100px] pointer-events-none" />
      
      {/* Sidebar - Glassmorphism & Metallic */}
      <Sidebar collections={collections} profile={profile} />

      {/* Main Content Area */}
      <main className="flex-1 flex flex-col h-screen min-w-0 z-10 relative">
        <div className="flex-1 overflow-y-auto w-full p-8 custom-scrollbar">
           {children}
        </div>
      </main>
    </div>
  )
}
