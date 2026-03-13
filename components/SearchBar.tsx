'use client'

import { Search } from 'lucide-react'
import { useRouter, usePathname, useSearchParams } from 'next/navigation'

export function SearchBar() {
  const router = useRouter()
  const pathname = usePathname()
  const searchParams = useSearchParams()
  
  const currentQuery = searchParams.get('q') || ''

  const handleSearch = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value
    const params = new URLSearchParams(searchParams.toString())

    if (value) {
      params.set('q', value)
    } else {
      params.delete('q')
    }

    router.replace(`${pathname}?${params.toString()}`)
  }

  return (
    <div className="bg-white/5 backdrop-blur-2xl border border-white/10 rounded-2xl p-1 flex items-center shadow-lg transition-all focus-within:border-white/30 focus-within:shadow-[0_0_20px_rgba(255,255,255,0.1)] mb-6 w-full max-w-md relative overflow-hidden group">
      {/* Specular highlight */}
      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-white/20 to-transparent opacity-50 pointer-events-none" />
      
      {/* Inner glow */}
      <div className="absolute inset-0 bg-gradient-to-b from-white/[0.03] to-transparent pointer-events-none rounded-2xl" />
      <div className="pl-3 pr-2">
        <Search className="w-5 h-5 text-white/50" />
      </div>
      <input
        type="text"
        placeholder="Search snippets by title, language, or #tag..."
        defaultValue={currentQuery}
        onChange={handleSearch}
        className="bg-transparent border-none outline-none text-white placeholder-white/40 px-2 py-2 w-full font-medium"
      />
    </div>
  )
}
