import { AuthForm } from '@/components/AuthForm'
import { Code2 } from 'lucide-react'

export default async function LoginPage(props: {
  searchParams: Promise<{ message?: string; error?: string }>
}) {
  const searchParams = await props.searchParams
  const message = searchParams.message
  const error = searchParams.error

  return (
    <div className="min-h-screen flex items-center justify-center p-4 font-sans overflow-hidden relative">
       {/* Background glow effects specific to login */}
      <div className="absolute -top-[20%] -right-[10%] w-[500px] h-[500px] bg-blue-500/20 rounded-full blur-[120px] pointer-events-none mix-blend-screen" />
      <div className="absolute -bottom-[20%] -left-[10%] w-[500px] h-[500px] bg-purple-500/10 rounded-full blur-[120px] pointer-events-none mix-blend-screen" />

      <div className="w-full max-w-md relative z-10">
        <div className="bg-zinc-900/40 backdrop-blur-2xl border border-white/10 rounded-3xl shadow-[0_0_40px_rgba(0,0,0,0.5)] overflow-hidden">
          {/* Specular Top Border */}
          <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-white/20 to-transparent opacity-50" />
          
          {/* Inner Glow */}
          <div className="absolute inset-0 bg-gradient-to-b from-white/[0.04] to-transparent pointer-events-none" />

          <div className="p-8 relative z-20">
            <div className="flex flex-col items-center justify-center space-y-4 mb-10">
              <div className="w-16 h-16 bg-white/[0.05] backdrop-blur-xl p-4 rounded-2xl border border-white/[0.08] flex items-center justify-center">
                <Code2 className="w-8 h-8 text-white" />
              </div>
              <div className="text-center">
                <h1 className="text-3xl font-semibold tracking-tight text-white antialiased pb-1">
                  Qutfa
                </h1>
                <p className="text-sm text-white/60 mt-2 font-medium">
                  Welcome to the ultimate code vault
                </p>
              </div>
            </div>

            {message && (
              <div className="mb-6 p-4 rounded-xl bg-green-900/20 border border-green-500/20 backdrop-blur-md flex flex-col items-center text-center">
                <p className="text-sm font-medium text-green-400">
                  {message}
                </p>
              </div>
            )}

            {error && (
              <div className="mb-6 p-4 rounded-xl bg-red-900/20 border border-red-500/20 backdrop-blur-md flex flex-col items-center text-center">
                <p className="text-sm font-medium text-red-400">
                  {error}
                </p>
              </div>
            )}

            <AuthForm />
          </div>
        </div>
      </div>
    </div>
  )
}
