'use client'

import { useState } from 'react'
import { ProfileForm } from '@/components/ProfileForm'
import { ExportSettings } from '@/components/ExportSettings'
import clsx from 'clsx'
import { Palette, ShieldAlert, User } from 'lucide-react'

interface SettingsTabsProps {
  profile: {
    full_name?: string | null
    avatar_url?: string | null
  }
}

export function SettingsTabs({ profile }: SettingsTabsProps) {
  const [activeTab, setActiveTab] = useState<'profile' | 'preferences' | 'danger zone'>('profile')

  const tabs = [
    { id: 'profile', label: 'Profile', icon: User },
    { id: 'preferences', label: 'Preferences', icon: Palette },
    { id: 'danger zone', label: 'Danger Zone', icon: ShieldAlert }
  ] as const

  return (
    <div className="w-full">
      {/* Tabs Header */}
      <div className="flex flex-wrap gap-2 mb-8 border-b border-white/10 pb-4">
        {tabs.map(tab => {
          const Icon = tab.icon
          const isActive = activeTab === tab.id
          
          return (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={clsx(
                "px-5 py-2.5 rounded-xl font-medium text-sm transition-all flex items-center gap-2",
                isActive 
                  ? "bg-white/10 text-white shadow-[inset_0_2px_10px_rgba(255,255,255,0.05)] border border-white/20" 
                  : "text-white/50 hover:text-white/80 hover:bg-white/5 border border-transparent"
              )}
            >
              <Icon className={clsx("w-4 h-4", isActive ? "text-white" : "text-white/40")} />
              {tab.label}
            </button>
          )
        })}
      </div>

      {/* Tabs Content */}
      <div className="relative">
        <div className={clsx("transition-opacity duration-300", activeTab === 'profile' ? 'opacity-100 relative' : 'opacity-0 hidden')}>
          <p className="text-sm text-white/50 mb-2 font-medium uppercase tracking-widest pl-2">
            Personal Information
          </p>
          <ProfileForm initialData={{
            full_name: profile?.full_name || undefined,
            avatar_url: profile?.avatar_url || undefined
          }} />
        </div>

        <div className={clsx("transition-opacity duration-300", activeTab === 'preferences' ? 'opacity-100 relative' : 'opacity-0 hidden')}>
          <div className="p-12 rounded-3xl bg-white/5 backdrop-blur-3xl border border-white/10 flex flex-col items-center justify-center text-center shadow-[0_8px_32px_0_rgba(255,255,255,0.05)]">
            <Palette className="w-12 h-12 text-white/20 mb-4" />
            <h3 className="text-xl font-bold glass-text mb-2">Editor Theme Selection</h3>
            <p className="text-white/40 max-w-sm">
              Customize syntax highlighting themes, tab widths, and editor preferences. Coming soon.
            </p>
          </div>
        </div>

        <div className={clsx("transition-opacity duration-300", activeTab === 'danger zone' ? 'opacity-100 relative flex flex-col items-center' : 'opacity-0 hidden')}>
          
          <ExportSettings />

          <div className="p-12 rounded-3xl bg-red-950/20 backdrop-blur-3xl border border-red-500/20 flex flex-col items-center justify-center text-center shadow-[0_8px_32px_0_rgba(239,68,68,0.05)] w-full max-w-2xl mt-6">
            <ShieldAlert className="w-12 h-12 text-red-500/40 mb-4" />
            <h3 className="text-xl font-bold text-red-400 mb-2">Delete Account</h3>
            <p className="text-red-400/50 max-w-sm mb-6">
              Permanently delete your account and all associated snippets. This action cannot be undone.
            </p>
            <div className="flex gap-4">
               <button className="px-6 py-2.5 rounded-xl bg-red-500/10 hover:bg-red-500/20 border border-red-500/20 text-red-400 font-bold transition-colors shadow-[0_0_15px_rgba(239,68,68,0.1)] hover:shadow-[0_0_20px_rgba(239,68,68,0.2)]">
                 Delete Account
               </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
