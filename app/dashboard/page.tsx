import { createClient } from '@/utils/supabase/server'
import { redirect } from 'next/navigation'
import { SignOutButton } from '@/components/SignOutButton'
import { Code2, FolderSync } from 'lucide-react'
import { getSnippets } from '@/app/actions/snippets'
import { getCollections } from '@/app/actions/collections'
import { CreateSnippetForm } from '@/components/CreateSnippetForm'
import { SnippetCard } from '@/components/SnippetCard'
import { SearchBar } from '@/components/SearchBar'
import { DashboardStaggerGroup, DashboardStaggerItem } from '@/components/DashboardAnimation'
import Link from 'next/link'

export default async function DashboardPage({
  searchParams,
}: {
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>
}) {
  const supabase = await createClient()

  const {
    data: { user },
    error,
  } = await supabase.auth.getUser()

  if (error || !user) {
    redirect('/login')
  }

  const snippets = await getSnippets()
  const collections = await getCollections()
  
  // Resolve searchParams before using
  const resolvedSearchParams = await searchParams
  const query = typeof resolvedSearchParams.q === 'string' ? resolvedSearchParams.q.toLowerCase() : ''
  const folderId = typeof resolvedSearchParams.folder === 'string' ? resolvedSearchParams.folder : null
  const tab = typeof resolvedSearchParams.tab === 'string' ? resolvedSearchParams.tab : null

  // Fetch folder details if folderId is provided
  let activeFolder = null
  if (folderId) {
    const { data } = await supabase
      .from('collections')
      .select('name')
      .eq('id', folderId)
      .single()
    activeFolder = data
  }

  // First filter by folder if requested
  const folderSnippets = folderId
    ? snippets.filter((snippet) => snippet.collection_id === folderId)
    : snippets

  // Second filter by tab if requested
  const tabSnippets = tab === 'favorites'
    ? folderSnippets.filter((snippet) => snippet.is_favorite)
    : folderSnippets

  // Then filter by search query
  const filteredSnippets = query
    ? tabSnippets.filter((snippet) => {
        const matchTitle = snippet.title.toLowerCase().includes(query)
        const matchLanguage = snippet.language.toLowerCase().includes(query)
        const matchTags = snippet.tags?.some((tag: string) =>
          tag.toLowerCase().includes(query)
        )
        return matchTitle || matchLanguage || matchTags
      })
    : tabSnippets

  return (
    <div className="font-sans h-full flex flex-col">
      {/* Navigation Header */}
      <nav className="bg-white/5 backdrop-blur-md border-b border-white/10 sticky top-0 z-30 mb-8 rounded-2xl md:hidden">
        <div className="px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-16">
            <div className="flex items-center">
              <div className="flex-shrink-0 flex items-center gap-2">
                <span className="text-xl font-semibold tracking-tight text-white antialiased">
                  Qutfa
                </span>
              </div>
            </div>
            <div className="flex items-center">
               <SignOutButton />
            </div>
          </div>
        </div>
      </nav>

      <div className="hidden md:flex justify-end mb-8">
         <SignOutButton />
      </div>

      {/* Main Content Area */}
      <main className="w-full flex-1 px-4 sm:px-6 lg:px-8">
        <DashboardStaggerGroup className="flex flex-col lg:flex-row gap-8 w-full">
          
          {/* Left Column: Create Form — fixed width */}
          <DashboardStaggerItem className="w-full lg:w-80 xl:w-96 shrink-0">
            <CreateSnippetForm />
          </DashboardStaggerItem>

          {/* Right Column: Snippets Grid — stretches to fill */}
          <div className="flex-1 min-w-0 space-y-6">
            <DashboardStaggerItem>
              {/* Header and Search Area */}
              <div className="flex flex-col gap-4 sm:flex-row sm:items-center justify-between">
                <div className="flex items-center gap-3">
                  <h2 className="text-2xl font-semibold tracking-tight text-white antialiased flex items-center gap-3">
                    {activeFolder ? (
                      <>
                        <FolderSync className="w-8 h-8 text-blue-400" />
                        {activeFolder.name}
                      </>
                    ) : (
                      'All Snippets'
                    )}
                  </h2>
                  <span className="bg-white/10 text-zinc-300 text-xs py-1 px-3 rounded-full border border-white/10 shadow-inner block mt-1">
                    {filteredSnippets.length} 
                    {query ? ` of ${tabSnippets.length}` : ' total'}
                  </span>
                </div>
              </div>
            </DashboardStaggerItem>

            <DashboardStaggerItem>
              <SearchBar />
            </DashboardStaggerItem>

            <DashboardStaggerItem>
              {snippets.length === 0 ? (
                // Absolute empty state (no snippets in DB anywhere)
                <div className="bg-white/5 backdrop-blur-md border border-white/10 rounded-2xl p-12 text-center shadow-lg mt-6">
                  <div className="mx-auto w-16 h-16 bg-white/5 border border-white/10 rounded-full flex items-center justify-center mb-4 shadow-inner backdrop-blur-2xl">
                    <Code2 className="w-8 h-8 text-white/50" />
                  </div>
                  <h3 className="text-lg font-medium text-white mb-2">
                    No snippets yet
                  </h3>
                  <p className="text-white/60 max-w-sm mx-auto mb-6">
                    Let AI analyze your first code! Paste a snippet on the left to get started.
                  </p>
                </div>
              ) : tabSnippets.length === 0 && tab === 'favorites' ? (
                // Favorites tab has no results
                <div className="bg-white/5 backdrop-blur-md border border-white/10 rounded-2xl p-12 text-center shadow-lg mt-6">
                  <h3 className="text-lg font-medium text-white mb-2">
                    No favorites yet
                  </h3>
                  <p className="text-white/60 max-w-sm mx-auto mb-6">
                    Star a snippet to add it to your favorites.
                  </p>
                  <Link href="/dashboard" className="px-4 py-2 bg-white/10 hover:bg-white/20 backdrop-blur-md text-white rounded-lg border border-white/10 text-sm transition-colors">
                    View All Snippets
                  </Link>
                </div>
              ) : folderSnippets.length === 0 && folderId ? (
                // Folder is empty
                <div className="bg-white/5 backdrop-blur-md border border-white/10 rounded-2xl p-12 text-center shadow-lg mt-6">
                  <h3 className="text-lg font-medium text-white mb-2">
                    This folder is empty
                  </h3>
                  <p className="text-white/60 max-w-sm mx-auto mb-6">
                    You can move snippets here or clear the filter to see all your code.
                  </p>
                  <Link href="/dashboard" className="px-4 py-2 bg-white/10 hover:bg-white/20 backdrop-blur-md text-white rounded-lg border border-white/10 text-sm transition-colors">
                    View All Snippets
                  </Link>
                </div>
              ) : filteredSnippets.length === 0 ? (
                // Search empty state
                 <div className="bg-white/5 backdrop-blur-md border border-white/10 rounded-2xl p-10 text-center shadow-lg mt-6">
                  <h3 className="text-lg font-medium text-white mb-2">
                    No matches found
                  </h3>
                  <p className="text-white/60 max-w-sm mx-auto mb-6">
                   We couldn't find any snippets matching "{query}".
                  </p>
                  <Link href={folderId ? `/dashboard?folder=${folderId}` : '/dashboard'} className="px-4 py-2 bg-white/10 hover:bg-white/20 backdrop-blur-md text-white rounded-lg border border-white/10 text-sm transition-colors">
                    Clear Search
                  </Link>
                </div>
              ) : (
                <div className="grid grid-cols-1 xl:grid-cols-2 gap-6 w-full">
                  {filteredSnippets.map((snippet) => (
                    <SnippetCard key={snippet.id} snippet={snippet} collections={collections} />
                  ))}
                </div>
              )}
            </DashboardStaggerItem>
          </div>

        </DashboardStaggerGroup>
      </main>
    </div>
  )
}
