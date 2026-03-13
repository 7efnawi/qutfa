'use client'

import { useState, useTransition } from 'react'
import { Code2, LayoutDashboard, Star, Settings, Menu, X, Folder, Plus, Loader2, User } from 'lucide-react'
import Link from 'next/link'
import { usePathname, useSearchParams } from 'next/navigation'
import { motion, AnimatePresence } from 'framer-motion'
import clsx from 'clsx'
import { Collection, createCollection } from '@/app/actions/collections'
import Image from 'next/image'
import { Logo } from '@/components/Logo'

interface SidebarProps {
  collections?: Collection[]
  profile?: {
    full_name?: string | null
    avatar_url?: string | null
    email?: string | null
  } | null
}

export function Sidebar({ collections = [], profile }: SidebarProps) {
  const [isOpen, setIsOpen] = useState(false)
  const [isCreating, setIsCreating] = useState(false)
  const [newFolderName, setNewFolderName] = useState('')
  const [isPending, startTransition] = useTransition()
  
  const pathname = usePathname()
  const searchParams = useSearchParams()
  const currentFolder = searchParams.get('folder')
  const currentTab = searchParams.get('tab')

  const links = [
    { href: '/dashboard', label: 'All Snippets', icon: LayoutDashboard },
    { href: '/dashboard?tab=favorites', label: 'Favorites', icon: Star },
    { href: '/dashboard/settings', label: 'Settings', icon: Settings },
  ]

  const handleCreateFolder = (e: React.FormEvent) => {
    e.preventDefault()
    if (!newFolderName.trim()) return

    startTransition(async () => {
      try {
        await createCollection(newFolderName.trim(), 'folder')
        setNewFolderName('')
        setIsCreating(false)
      } catch (error) {
        console.error('Failed to create folder:', error)
      }
    })
  }

  const NavLinks = () => (
    <>
      <div className="space-y-1">
        {links.map((link) => {
          // If we're on /dashboard and there's no folder, no tab, 'All Snippets' is active
          const isDashboardBase = link.href === '/dashboard' && pathname === '/dashboard' && !currentFolder && !currentTab
          const isTabActive = link.href.includes('tab=favorites') && currentTab === 'favorites'
          const isActive = (pathname === link.href && link.href !== '/dashboard' && !link.href.includes('?')) || isDashboardBase || isTabActive
          const Icon = link.icon

          return (
            <Link
              key={link.href}
              href={link.href}
              onClick={() => setIsOpen(false)}
              className={clsx(
                'flex items-center gap-3 px-3 py-2.5 rounded-xl transition-all',
                isActive
                  ? 'bg-white/10 text-white shadow-[inset_0_2px_10px_rgba(255,255,255,0.05)] border border-white/20'
                  : 'text-white/60 hover:text-white hover:bg-white/5 border border-transparent hover:border-white/5'
              )}
            >
              <Icon className={clsx('w-5 h-5', isActive ? 'text-zinc-300' : '')} />
              <span className="font-medium text-sm">{link.label}</span>
            </Link>
          )
        })}
      </div>

      {/* Collections Section */}
      <div className="pt-6 mt-6 border-t border-white/5">
        <div className="px-3 flex items-center justify-between mb-2">
          <span className="text-xs font-semibold text-zinc-500 uppercase tracking-wider">
            Collections
          </span>
          <button 
            onClick={() => setIsCreating(true)}
            className="p-1 rounded-md text-zinc-400 hover:text-white hover:bg-white/10 transition-colors"
            title="Create new collection"
            aria-label="Create new collection"
          >
            <Plus className="w-4 h-4" />
          </button>
        </div>

        {/* Create Folder Form */}
        <AnimatePresence>
          {isCreating && (
            <motion.form
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              onSubmit={handleCreateFolder}
              className="px-3 mb-3 overflow-hidden"
            >
              <div className="flex gap-2">
                <input
                  type="text"
                  value={newFolderName}
                  onChange={(e) => setNewFolderName(e.target.value)}
                  placeholder="Folder name..."
                  autoFocus
                  className="w-full bg-black/40 border border-white/10 rounded-lg px-3 py-1.5 text-sm text-zinc-200 focus:outline-none focus:border-zinc-500 focus:ring-1 focus:ring-zinc-500/50"
                  disabled={isPending}
                />
                <button
                  type="submit"
                  disabled={!newFolderName.trim() || isPending}
                  className="px-2 py-1.5 bg-zinc-800 hover:bg-zinc-700 disabled:opacity-50 text-white rounded-lg border border-white/10 text-xs font-medium flex items-center justify-center min-w-[36px]"
                >
                  {isPending ? <Loader2 className="w-3 h-3 animate-spin" /> : 'Add'}
                </button>
              </div>
            </motion.form>
          )}
        </AnimatePresence>

        <div className="space-y-1">
          {collections.map((collection) => {
            const isActive = currentFolder === collection.id
            return (
              <Link
                key={collection.id}
                href={`/dashboard?folder=${collection.id}`}
                onClick={() => setIsOpen(false)}
                className={clsx(
                  'flex items-center gap-3 px-3 py-2.5 rounded-xl transition-all',
                  isActive
                    ? 'bg-white/10 text-white shadow-[inset_0_2px_10px_rgba(255,255,255,0.05)] border border-white/20'
                    : 'text-white/60 hover:text-white hover:bg-white/5 border border-transparent hover:border-white/5'
                )}
              >
                <Folder className={clsx('w-5 h-5 fill-current/10', isActive ? 'text-blue-400' : 'text-zinc-500')} />
                <span className="font-medium text-sm truncate">{collection.name}</span>
              </Link>
            )
          })}
          
          {collections.length === 0 && !isCreating && (
            <div className="px-3 py-4 text-xs text-center text-zinc-600 italic">
              No collections yet
            </div>
          )}
        </div>
      </div>
    </>
  )

  const UserProfile = () => {
    if (!profile) return null
    return (
      <div className="p-4 border-t border-white/5 mt-auto">
        <Link 
          href="/dashboard/settings" 
          onClick={() => setIsOpen(false)}
          className="flex items-center gap-3 p-2 rounded-xl hover:bg-white/5 transition-colors group"
        >
          <div className="w-10 h-10 rounded-full bg-black/40 border border-white/10 overflow-hidden shadow-inner flex shrink-0 items-center justify-center relative">
            {profile.avatar_url ? (
              <Image src={profile.avatar_url} alt="Avatar" fill className="object-cover" />
            ) : (
              <User className="w-5 h-5 text-white/50 group-hover:text-white/80 transition-colors" />
            )}
          </div>
          <div className="flex flex-col overflow-hidden">
            <span className="text-sm font-medium text-white truncate">
              {profile.full_name || profile.email || 'User'}
            </span>
            <span className="text-xs text-white/50 truncate">
              View Profile
            </span>
          </div>
        </Link>
      </div>
    )
  }

  return (
    <>
      {/* Mobile Menu Toggle */}
      <div className="md:hidden fixed top-4 right-4 z-50">
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="p-2 rounded-xl bg-white/5 flex items-center justify-center backdrop-blur-2xl border border-white/10 text-white/80 hover:text-white hover:bg-white/10 shadow-[0_0_15px_rgba(255,255,255,0.05)]"
          aria-label={isOpen ? "Close menu" : "Open menu"}
          aria-expanded={isOpen}
        >
          {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Mobile Sidebar Overlay */}
      <AnimatePresence>
        {isOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsOpen(false)}
              className="md:hidden fixed inset-0 z-30 bg-black/60 backdrop-blur-sm"
            />
            <motion.aside
              initial={{ x: '-100%' }}
              animate={{ x: 0 }}
              exit={{ x: '-100%' }}
              transition={{ type: 'spring', bounce: 0, duration: 0.4 }}
              className="md:hidden fixed inset-y-0 left-0 z-40 w-64 bg-black/60 backdrop-blur-3xl border-r border-white/10 shadow-2xl flex flex-col"
            >
              <div className="h-20 flex items-center px-6 border-b border-white/5">
                <Logo />
              </div>
              <nav className="flex-1 px-4 py-8 overflow-y-auto custom-scrollbar">
                <NavLinks />
              </nav>
              <UserProfile />
            </motion.aside>
          </>
        )}
      </AnimatePresence>

      {/* Desktop Sidebar */}
      <aside className="hidden md:flex flex-col w-64 bg-white/[0.02] backdrop-blur-3xl border-r border-white/10 shadow-2xl z-20 shrink-0">
        <div className="h-20 flex items-center px-6 border-b border-white/5">
          <Logo linkTo="/dashboard" />
        </div>
        <nav className="flex-1 px-4 py-8 overflow-y-auto custom-scrollbar">
          <NavLinks />
        </nav>
        <UserProfile />
      </aside>
    </>
  )
}
