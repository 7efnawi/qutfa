'use client'

import { useState, useTransition } from 'react'
import { deleteSnippet, updateSnippetCollection, toggleSnippetPublicStatus, toggleFavoriteStatus } from '@/app/actions/snippets'
import { Collection } from '@/app/actions/collections'
import { Copy, Trash2, Check, Loader2, FolderSync, ChevronDown, Share2, Star, X } from 'lucide-react'
import { CodeBlock } from '@/components/CodeBlock'
import { motion, AnimatePresence } from 'framer-motion'
import clsx from 'clsx'

export interface Snippet {
  id: string
  title: string
  description?: string
  language: string
  tags: string[]
  code: string
  collection_id?: string | null
  is_public?: boolean
  share_id?: string | null
  is_favorite?: boolean
}

export function SnippetCard({ 
  snippet,
  collections = []
}: { 
  snippet: Snippet
  collections?: Collection[] 
}) {
  const [isCopied, setIsCopied] = useState(false)
  const [isShareCopied, setIsShareCopied] = useState(false)
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [isPending, startTransition] = useTransition()

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(snippet.code)
      setIsCopied(true)
      setTimeout(() => setIsCopied(false), 2000)
    } catch (err) {
      console.error('Failed to copy text: ', err)
    }
  }

  const handleDelete = () => {
    startTransition(async () => {
      try {
        await deleteSnippet(snippet.id)
      } catch (err) {
         console.error('Failed to delete snippet: ', err)
      }
    })
  }

  const handleMove = (collectionId: string | null) => {
    setIsMenuOpen(false)
    startTransition(async () => {
      try {
        await updateSnippetCollection(snippet.id, collectionId)
      } catch (err) {
         console.error('Failed to move snippet: ', err)
      }
    })
  }

  const handleShare = () => {
    startTransition(async () => {
      try {
        const share_id = await toggleSnippetPublicStatus(snippet.id, snippet.is_public || false)
        if (share_id) {
          const url = `${window.location.origin}/s/${share_id}`
          await navigator.clipboard.writeText(url)
          setIsShareCopied(true)
          setTimeout(() => setIsShareCopied(false), 2000)
        }
      } catch (err) {
        console.error('Failed to share snippet: ', err)
      }
    })
  }

  const handleFavorite = () => {
    startTransition(async () => {
      try {
        await toggleFavoriteStatus(snippet.id, snippet.is_favorite || false)
      } catch (err) {
        console.error('Failed to toggle favorite: ', err)
      }
    })
  }

  const currentCollection = collections.find(c => c.id === snippet.collection_id)

  return (
    <>
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, ease: "easeOut" }}
      whileHover={{ scale: 1.02, y: -2 }}
      className="w-full flex flex-col relative bg-white/[0.03] backdrop-blur-3xl border border-white/[0.08] rounded-3xl p-5"
    >
      <div className="absolute inset-0 bg-gradient-to-b from-white/[0.04] to-transparent pointer-events-none" />

      {/* Header section */}
      <div className="flex flex-col xl:flex-row justify-between items-start xl:items-center gap-4 mb-4 w-full relative z-10">
        <div className="flex-1 min-w-0 pr-4">
          <h3 className="text-lg font-medium tracking-tight text-white flex-1 min-w-0 truncate">
            {snippet.title}
          </h3>
          <div className="flex flex-wrap items-center gap-2 mt-1.5">
            <span className="inline-block px-3 py-0.5 rounded-full text-[11px] bg-white/[0.08] backdrop-blur-md text-white/60 font-medium uppercase tracking-widest">
              {snippet.language}
            </span>
            {currentCollection && (
              <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[11px] font-medium text-blue-300/80 bg-blue-900/20 border border-white/[0.05] backdrop-blur-md">
                <FolderSync className="w-3 h-3" />
                <span className="truncate max-w-[100px]">{currentCollection.name}</span>
              </span>
            )}
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex items-center gap-2 shrink-0 flex-wrap">
          
          {/* Move to Folder Dropdown */}
          <div className="relative">
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              disabled={isPending}
              className="p-1.5 rounded-lg bg-white/[0.05] hover:bg-white/[0.1] text-white/60 hover:text-white transition-all border border-white/[0.05] shadow-sm flex items-center gap-1 disabled:opacity-50"
              title="Move to folder"
            >
               {isPending ? (
                 <Loader2 className="w-4 h-4 animate-spin" />
               ) : (
                 <FolderSync className="w-4 h-4" />
               )}
            </button>
            
            <AnimatePresence>
              {isMenuOpen && (
                <>
                  <div 
                    className="fixed inset-0 z-40" 
                    onClick={() => setIsMenuOpen(false)} 
                  />
                  <motion.div
                    initial={{ opacity: 0, y: 10, scale: 0.95 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 10, scale: 0.95 }}
                    transition={{ duration: 0.15 }}
                    className="absolute right-0 top-full mt-2 w-48 bg-black/80 backdrop-blur-3xl border border-white/10 rounded-xl shadow-[0_8px_32px_rgba(255,255,255,0.05)] z-50 overflow-hidden py-1"
                  >
                    <div className="px-3 py-2 text-xs font-semibold text-zinc-500 uppercase tracking-widest border-b border-white/5 mb-1">
                      Move To...
                    </div>
                    
                    <button
                      onClick={() => handleMove(null)}
                      className={clsx(
                        "w-full text-left px-4 py-2 text-sm font-medium transition-colors flex items-center justify-between",
                        !snippet.collection_id 
                          ? "bg-white/10 text-white" 
                          : "text-white/60 hover:text-white hover:bg-white/5"
                      )}
                    >
                      <span>No Folder</span>
                      {!snippet.collection_id && <Check className="w-4 h-4 text-blue-400" />}
                    </button>
                    
                    {collections.map(c => (
                       <button
                         key={c.id}
                         onClick={() => handleMove(c.id)}
                         className={clsx(
                           "w-full text-left px-4 py-2 text-sm font-medium transition-colors flex items-center justify-between",
                           snippet.collection_id === c.id 
                             ? "bg-white/10 text-white" 
                             : "text-white/60 hover:text-white hover:bg-white/5"
                         )}
                       >
                         <span className="truncate pr-2">{c.name}</span>
                         {snippet.collection_id === c.id && <Check className="w-4 h-4 text-blue-400 shrink-0" />}
                       </button>
                    ))}
                  </motion.div>
                </>
              )}
            </AnimatePresence>
          </div>

          <button
            onClick={handleCopy}
            className="p-1.5 rounded-lg bg-white/[0.05] hover:bg-white/[0.1] text-white/50 hover:text-white transition-all border border-white/[0.05] shadow-sm"
            title="Copy to clipboard"
            aria-label="Copy to clipboard"
          >
            {isCopied ? (
              <Check className="w-4 h-4 text-green-400" />
            ) : (
              <Copy className="w-4 h-4" />
            )}
          </button>
          
          <button
            onClick={handleShare}
            disabled={isPending}
            className="p-1.5 rounded-lg bg-white/[0.05] hover:bg-white/[0.1] text-white/50 hover:text-white transition-all border border-white/[0.05] shadow-sm disabled:opacity-50"
            title={snippet.is_public ? "Copy share link" : "Share snippet"}
            aria-label={snippet.is_public ? "Copy share link" : "Share snippet"}
          >
            {isShareCopied ? (
              <Check className="w-4 h-4 text-green-400" />
            ) : (
              <Share2 className="w-4 h-4" />
            )}
          </button>

          <button
            onClick={handleFavorite}
            disabled={isPending}
            className="p-1.5 rounded-lg bg-white/[0.05] hover:bg-white/[0.1] text-white/50 hover:text-white transition-all border border-white/[0.05] shadow-sm disabled:opacity-50"
            title={snippet.is_favorite ? "Remove from favorites" : "Add to favorites"}
            aria-label={snippet.is_favorite ? "Remove from favorites" : "Add to favorites"}
          >
            <Star className={clsx("w-4 h-4 shrink-0", snippet.is_favorite ? "fill-yellow-400 text-yellow-400" : "")} />
          </button>

          <button
            onClick={handleDelete}
            disabled={isPending}
            className="p-1.5 rounded-lg bg-white/[0.05] hover:bg-red-500/10 text-white/50 hover:text-red-400 transition-all border border-white/[0.05] shadow-sm disabled:opacity-50 disabled:cursor-not-allowed"
            title="Delete snippet"
            aria-label="Delete snippet"
          >
            <Trash2 className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Description */}
      {snippet.description && (
        <p className="text-sm text-white/60 font-medium mb-5 line-clamp-2 relative z-10 leading-relaxed">
          {snippet.description}
        </p>
      )}

      {/* Code Block */}
      <div onClick={() => setIsModalOpen(true)} className="relative max-h-48 overflow-hidden cursor-pointer group rounded-xl border border-white/5 mt-4">
        <CodeBlock code={snippet.code} language={snippet.language} />
        <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-[#050505] via-[#050505]/80 to-transparent flex items-end justify-center pb-4 opacity-90 group-hover:opacity-100 transition-all">
          <span className="bg-white/10 text-white text-[11px] font-medium px-5 py-2 rounded-full backdrop-blur-md border border-white/10 shadow-lg tracking-wide uppercase">Click to Expand</span>
        </div>
      </div>

      {/* Tags */}
      {snippet.tags && snippet.tags.length > 0 && (
        <div className="flex flex-wrap gap-2 mt-5 pt-4 border-t border-white/10 relative z-10">
          {snippet.tags.map((tag) => (
            <span
              key={tag}
              className="px-2.5 py-1 text-[11px] font-medium text-white/60 bg-white/[0.05] border border-white/[0.05] rounded-md backdrop-blur-md"
            >
              #{tag}
            </span>
          ))}
        </div>
      )}
      </motion.div>

      {/* Code Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 z-[9999] flex items-center justify-center p-4 sm:p-8 bg-black/50 backdrop-blur-2xl transition-all" onClick={() => setIsModalOpen(false)}>
          <div className="w-full max-w-5xl max-h-[85vh] flex flex-col bg-[#050505]/80 backdrop-blur-3xl border border-white/[0.08] rounded-3xl shadow-2xl overflow-hidden" onClick={e => e.stopPropagation()}>
            {/* Header */}
            <div className="flex justify-between items-center p-5 border-b border-white/[0.05] bg-white/[0.02]">
              <h3 className="text-xl font-semibold tracking-tight text-white pr-4">{snippet.title}</h3>
              <button onClick={() => setIsModalOpen(false)} className="text-white/50 hover:text-white bg-white/5 hover:bg-white/10 p-2 rounded-xl transition-colors" aria-label="Close modal">
                <X className="w-5 h-5" />
              </button>
            </div>
            {/* Body */}
            <div className="p-6 overflow-auto flex-1 w-full custom-scrollbar">
              <CodeBlock code={snippet.code} language={snippet.language} />
            </div>
          </div>
        </div>
      )}
    </>
  )
}
