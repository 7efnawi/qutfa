'use client'

import { useState } from 'react'
import { exportUserData } from '@/app/actions/export'
import { Download, Loader2 } from 'lucide-react'

export function ExportSettings() {
  const [isExporting, setIsExporting] = useState(false)

  const handleExport = async () => {
    setIsExporting(true)
    try {
      const data = await exportUserData()
      
      const jsonString = JSON.stringify(data, null, 2)
      const blob = new Blob([jsonString], { type: 'application/json' })
      const url = URL.createObjectURL(blob)
      
      const a = document.createElement('a')
      a.href = url
      a.download = `Qutfa_Backup_${new Date().toISOString().split('T')[0]}.json`
      
      document.body.appendChild(a)
      a.click()
      document.body.removeChild(a)
      URL.revokeObjectURL(url)
    } catch (error) {
      console.error('Export failed:', error)
      alert('Failed to export data. Please try again.')
    } finally {
      setIsExporting(false)
    }
  }

  return (
    <div className="bg-white/5 backdrop-blur-3xl border border-white/10 rounded-3xl p-8 mb-6 relative overflow-hidden shadow-[0_8px_32px_0_rgba(255,255,255,0.05)] text-white w-full max-w-2xl mt-6">
      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-white/20 to-transparent opacity-50" />
      <div className="absolute inset-0 bg-gradient-to-b from-white/[0.04] to-transparent pointer-events-none rounded-3xl" />
      
      <div className="relative z-10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
        <div>
          <h3 className="text-xl font-bold glass-text mb-2">Data Backup & Export</h3>
          <p className="text-sm text-white/50 max-w-sm">
            Download a complete JSON backup of all your personal snippets and collections. You can use this file for safekeeping or migrations.
          </p>
        </div>
        
        <button
          onClick={handleExport}
          disabled={isExporting}
          className="flex-shrink-0 flex items-center gap-2 bg-white/5 hover:bg-white/10 border border-white/10 text-white transition-all rounded-xl py-3 px-6 shadow-[0_0_15px_rgba(255,255,255,0.05)] hover:shadow-[0_0_20px_rgba(255,255,255,0.2)] disabled:opacity-50 disabled:cursor-not-allowed font-medium text-sm"
        >
          {isExporting ? (
            <>
              <Loader2 className="w-4 h-4 animate-spin" />
              Processing...
            </>
          ) : (
            <>
              <Download className="w-4 h-4" />
              Download Archive
            </>
          )}
        </button>
      </div>
    </div>
  )
}
