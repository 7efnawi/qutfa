'use client'

import { useState, useTransition } from 'react'
import { signIn, signUp } from '@/app/actions/auth'
import { Mail, Lock, Loader2 } from 'lucide-react'

export function AuthForm() {
  const [isLogin, setIsLogin] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [isPending, startTransition] = useTransition()

  async function handleSubmit(formData: FormData) {
    setError(null)

    startTransition(async () => {
      const result = isLogin ? await signIn(formData) : await signUp(formData)

      if (result?.error) {
        setError(result.error)
      }
    })
  }

  return (
    <div className="w-full">
      <form action={handleSubmit} className="space-y-5">
        {error && (
          <div className="p-3 text-sm text-red-400 bg-red-900/20 rounded-xl border border-red-500/20 backdrop-blur-md">
            {error}
          </div>
        )}

        <div className="space-y-2 relative">
          <label
            htmlFor="email"
            className="block text-sm font-medium text-zinc-300 ml-1"
          >
            Email
          </label>
          <div className="relative group">
            <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none">
              <Mail className="h-5 w-5 text-zinc-500 group-focus-within:text-blue-400 transition-colors" />
            </div>
            <input
              id="email"
              name="email"
              type="email"
              required
              placeholder="you@example.com"
              className="block w-full pl-11 pr-4 py-3 border border-white/10 rounded-xl bg-white/5 text-white placeholder-white/40 focus:outline-none focus:ring-1 focus:ring-white/30 focus:border-white/30 transition-all sm:text-sm backdrop-blur-2xl shadow-inner"
            />
          </div>
        </div>

        <div className="space-y-2 relative">
          <label
            htmlFor="password"
            className="block text-sm font-medium text-zinc-300 ml-1"
          >
            Password
          </label>
          <div className="relative group">
            <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none">
              <Lock className="h-5 w-5 text-zinc-500 group-focus-within:text-blue-400 transition-colors" />
            </div>
            <input
              id="password"
              name="password"
              type="password"
              required
              placeholder="••••••••"
              className="block w-full pl-11 pr-4 py-3 border border-white/10 rounded-xl bg-white/5 text-white placeholder-white/40 focus:outline-none focus:ring-1 focus:ring-white/30 focus:border-white/30 transition-all sm:text-sm backdrop-blur-2xl shadow-inner"
            />
          </div>
        </div>

        <button
          type="submit"
          disabled={isPending}
          className="w-full flex justify-center items-center py-3 px-4 border border-white/10 rounded-xl shadow-[0_0_20px_rgba(255,255,255,0.05)] text-sm font-bold text-white bg-white/5 hover:bg-white/10 backdrop-blur-3xl focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-white/50 focus:ring-offset-black disabled:opacity-50 disabled:cursor-not-allowed transition-all uppercase tracking-widest mt-6"
        >
          {isPending ? (
            <>
              <Loader2 className="animate-spin -ml-1 mr-2 h-4 w-4" />
              {isLogin ? 'Signing in...' : 'Signing up...'}
            </>
          ) : isLogin ? (
            'Sign in'
          ) : (
            'Sign up'
          )}
        </button>
      </form>

      <div className="mt-6 text-center">
        <button
          type="button"
          onClick={() => {
            setIsLogin(!isLogin)
            setError(null)
          }}
          className="text-sm font-medium text-white/60 hover:text-white transition-colors"
        >
          {isLogin
            ? "Don't have an account? Sign up"
            : 'Already have an account? Sign in'}
        </button>
      </div>
    </div>
  )
}
