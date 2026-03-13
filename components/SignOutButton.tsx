'use client'

import { useTransition } from 'react'
import { signOut } from '@/app/actions/auth'
import { LogOut, Loader2 } from 'lucide-react'

export function SignOutButton() {
  const [isPending, startTransition] = useTransition()

  function handleSignOut() {
    startTransition(async () => {
      await signOut()
    })
  }

  return (
    <button
      onClick={handleSignOut}
      disabled={isPending}
      className="flex items-center gap-2 px-4 py-2 text-sm font-medium text-white bg-white/5 hover:bg-red-500/20 hover:text-red-400 rounded-xl transition-all border border-white/10 hover:border-red-500/40 backdrop-blur-md shadow-sm disabled:opacity-50 disabled:cursor-not-allowed group"
    >
      {isPending ? (
        <>
          <Loader2 className="w-4 h-4 animate-spin" />
          Signing out...
        </>
      ) : (
        <>
          <LogOut className="w-4 h-4" />
          Sign out
        </>
      )}
    </button>
  )
}
