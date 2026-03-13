'use client'

import { useState, useTransition } from 'react'
import { createSnippet } from '@/app/actions/snippets'
import { Sparkles, Loader2 } from 'lucide-react'
import { motion } from 'framer-motion'

export function CreateSnippetForm() {
  const [code, setCode] = useState('')
  const [isPending, startTransition] = useTransition()

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    if (!code.trim()) return

    startTransition(async () => {
      try {
        await createSnippet(code)
        // Clear the form on success
        setCode('')
      } catch (error) {
        console.error('Failed to create snippet:', error)
      }
    })
  }

  return (
    <div className="w-full flex flex-col bg-white/[0.03] backdrop-blur-3xl border border-white/[0.08] rounded-3xl shadow-2xl p-6 transition-all duration-300 overflow-hidden group">
      <div className="absolute inset-0 bg-gradient-to-b from-white/[0.04] to-transparent pointer-events-none" />

      <h2 className="relative z-10 text-xl font-semibold tracking-tight text-white antialiased mb-4 flex items-center gap-2">
        <Sparkles className="w-5 h-5 text-white" />
        Add Smart Snippet
      </h2>

      <form onSubmit={handleSubmit} className="space-y-4 relative z-10">
        <div className="relative group/input">
           {/* Focus Glow Ring */}
           <div className="absolute -inset-0.5 bg-gradient-to-r from-white/20 to-transparent rounded-xl opacity-0 group-focus-within/input:opacity-100 transition-opacity duration-500 blur-md" />
           
           <textarea
             value={code}
             onChange={(e) => setCode(e.target.value)}
             placeholder="Paste your raw code here. AI will detect the language, add tags, and write a summary..."
             className="relative bg-black/40 border border-white/10 text-white focus:outline-none focus:border-white/30 focus:ring-1 focus:ring-white/30 rounded-xl p-4 font-mono w-full min-h-[150px] resize-y placeholder-white/40 custom-scrollbar block transition-all shadow-inner backdrop-blur-xl"
             required
           />
        </div>

        <button
          type="submit"
          disabled={isPending || !code.trim()}
          className="bg-white/[0.05] hover:bg-white/[0.1] text-white font-semibold transition-all duration-300 rounded-xl py-3 px-6 flex items-center justify-center gap-2 mt-4 w-full backdrop-blur-md disabled:opacity-50 disabled:cursor-not-allowed border border-white/[0.05] relative overflow-hidden"
        >
          {isPending ? (
            <>
              <Loader2 className="w-5 h-5 animate-spin relative z-10" />
              <span className="relative z-10">AI is analyzing...</span>
              {/* Animated subtle overlay for loading state */}
              <motion.div 
                 className="absolute inset-0 bg-white/10"
                 animate={{ opacity: [0, 1, 0] }}
                 transition={{ repeat: Infinity, duration: 1 }}
              />
            </>
          ) : (
            <>
              <Sparkles className="w-5 h-5 fill-white/80 text-white relative z-10" />
              <span className="relative z-10">Save & Analyze</span>
            </>
          )}
        </button>
      </form>
    </div>
  )
}
