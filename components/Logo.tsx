import Link from 'next/link'

export function Logo({ size = 'default', linkTo }: { size?: 'default' | 'large'; linkTo?: string }) {
  const s = size === 'large' ? 40 : 28

  const icon = (
    <svg
      width={s}
      height={s}
      viewBox="0 0 32 32"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-label="Qutfa logo"
    >
      {/* Speech bubble body — rounded rectangle */}
      <rect x="4" y="4" width="24" height="19" rx="5" stroke="white" strokeWidth="1.8" fill="none" />
      {/* Speech bubble tail */}
      <path d="M10 23 L14 28 L18 23" stroke="white" strokeWidth="1.8" fill="none" strokeLinejoin="round" />
      {/* Code brackets < > */}
      <path d="M13 10 L9.5 14 L13 18" stroke="white" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" fill="none" />
      <path d="M19 10 L22.5 14 L19 18" stroke="white" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" fill="none" />
    </svg>
  )

  const text = (
    <span className={`${size === 'large' ? 'text-3xl' : 'text-xl'} font-semibold tracking-tight text-white antialiased`}>
      Qutfa
    </span>
  )

  const content = (
    <div className="flex items-center gap-3">
      <div className="bg-white/[0.05] p-2 rounded-xl border border-white/[0.08]">
        {icon}
      </div>
      {text}
    </div>
  )

  if (linkTo) {
    return (
      <Link href={linkTo} className="group">
        {content}
      </Link>
    )
  }

  return content
}
