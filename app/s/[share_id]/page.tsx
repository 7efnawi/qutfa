import { getPublicSnippet } from '@/app/actions/snippets'
import { notFound } from 'next/navigation'
import { CodeBlock } from '@/components/CodeBlock'
import Link from 'next/link'
import { Code2 } from 'lucide-react'

export default async function PublicSnippetPage(props: {
  params: Promise<{ share_id: string }>
}) {
  const params = await props.params
  const snippet = await getPublicSnippet(params.share_id)

  if (!snippet) {
    notFound()
  }

  return (
    <div className="min-h-screen bg-black text-white font-sans flex flex-col items-center justify-center p-4 sm:p-8 relative overflow-hidden">
      {/* Background Orbs */}
      <div className="absolute top-[-20%] left-[-10%] w-[500px] h-[500px] bg-blue-500/10 rounded-full blur-[120px] pointer-events-none mix-blend-screen" />
      <div className="absolute bottom-[-20%] right-[-10%] w-[500px] h-[500px] bg-purple-500/10 rounded-full blur-[120px] pointer-events-none mix-blend-screen" />

      <main className="w-full max-w-4xl relative z-10 flex flex-col pt-8">
        <div className="bg-white/5 backdrop-blur-3xl border border-white/10 shadow-[0_8px_32px_0_rgba(255,255,255,0.05)] rounded-3xl p-8 flex flex-col gap-6">
          <div className="flex flex-col gap-3">
            <h1 className="text-3xl font-semibold tracking-tight text-white antialiased">
              {snippet.title}
            </h1>
            
            {(snippet.description || snippet.explanation) && (
              <p className="text-white/60 text-base leading-relaxed max-w-2xl">
                {snippet.description || snippet.explanation}
              </p>
            )}

            <div className="flex flex-wrap items-center gap-2 mt-2">
              <span className="inline-block px-3 py-1 rounded-full text-xs bg-white/10 backdrop-blur-md text-white font-bold uppercase tracking-widest shadow-[inset_0_1px_rgba(255,255,255,0.2)]">
                {snippet.language}
              </span>
              {snippet.tags && snippet.tags.length > 0 && snippet.tags.map((tag: string) => (
                <span key={tag} className="px-3 py-1 text-xs font-medium text-white/70 bg-black/40 border border-white/5 rounded-full backdrop-blur-md">
                  #{tag}
                </span>
              ))}
            </div>
          </div>

          <div className="relative mt-2 rounded-xl overflow-hidden shadow-2xl border border-white/5">
            <CodeBlock code={snippet.code} language={snippet.language} />
          </div>
        </div>

        <div className="mt-8 flex justify-center">
          <Link 
            href="/"
            className="group flex items-center gap-2 px-4 py-2 bg-white/[0.05] hover:bg-white/[0.1] border border-white/[0.08] rounded-full backdrop-blur-md transition-all"
          >
            <Code2 className="w-4 h-4 text-white/70 group-hover:text-white transition-colors" />
            <span className="text-sm font-medium text-white/70 group-hover:text-white transition-colors">
              Powered by Qutfa
            </span>
          </Link>
        </div>
      </main>
    </div>
  )
}
