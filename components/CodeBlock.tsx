'use client'

import { useMemo } from 'react'
import Prism from 'prismjs'

if (typeof window !== 'undefined') {
  Prism.manual = true
}

// Import core languages you might expect; Prism supports many but requires importing them
import 'prismjs/components/prism-javascript'
import 'prismjs/components/prism-typescript'
import 'prismjs/components/prism-jsx'
import 'prismjs/components/prism-tsx'
import 'prismjs/components/prism-css'
import 'prismjs/components/prism-python'
import 'prismjs/components/prism-json'
import 'prismjs/components/prism-bash'
import 'prismjs/components/prism-sql'

// Import our custom metallic theme
import '@/styles/prism-metallic.css'

interface CodeBlockProps {
  code: string
  language: string
}

export function CodeBlock({ code, language }: CodeBlockProps) {
  const normalizedLanguage = language.toLowerCase().trim()
  
  const highlightedHtml = useMemo(() => {
    try {
      const validLanguageStr = Prism.languages[normalizedLanguage] ? normalizedLanguage : 'javascript'
      const lang = Prism.languages[validLanguageStr]
      return Prism.highlight(code, lang, validLanguageStr)
    } catch (e) {
      console.error('Prism highlighting failed:', e)
      return code
    }
  }, [code, normalizedLanguage])

  // Add a fallback language string for highlighting class
  const highlightClass = `language-${normalizedLanguage || 'plaintext'}`

  return (
    <div className="relative mt-auto w-full">
      <div className="bg-zinc-950/80 border border-white/5 rounded-xl overflow-hidden shadow-inner flex items-stretch">
        <pre className={`${highlightClass} p-4 text-sm font-mono overflow-x-auto w-full custom-scrollbar m-0`} tabIndex={0}>
          <code className={highlightClass} dangerouslySetInnerHTML={{ __html: highlightedHtml }} />
        </pre>
      </div>
    </div>
  )
}
