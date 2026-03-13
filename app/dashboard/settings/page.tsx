import { createClient } from '@/utils/supabase/server'
import { redirect } from 'next/navigation'
import { SettingsTabs } from '@/components/SettingsTabs'
import { Settings } from 'lucide-react'

export default async function SettingsPage() {
  const supabase = await createClient()

  const {
    data: { user },
    error,
  } = await supabase.auth.getUser()

  if (error || !user) {
    redirect('/login')
  }

  // Fetch current profile data
  const { data: profile } = await supabase
    .from('profiles')
    .select('full_name, avatar_url')
    .eq('id', user.id)
    .single()

  return (
    <div className="font-sans w-full max-w-4xl">
      <div className="flex items-center gap-3 mb-8">
        <div className="p-3 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-xl shadow-[0_0_15px_rgba(255,255,255,0.05)]">
          <Settings className="w-8 h-8 text-white/80" />
        </div>
        <h1 className="text-3xl font-semibold tracking-tight text-white antialiased">
          Account Settings
        </h1>
      </div>

      <SettingsTabs profile={profile || {}} />
    </div>
  )
}
