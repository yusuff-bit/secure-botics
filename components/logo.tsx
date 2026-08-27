import Link from 'next/link'
import { cn } from '@/lib/utils'

export function Logo({ className }: { className?: string }) {
  return (
    <Link
      href="/"
      className={cn(
        'group inline-flex items-center gap-2.5 font-sans',
        className,
      )}
      aria-label="Secure Botics home"
    >
      <span className="relative flex size-9 items-center justify-center rounded-lg border border-primary/40 bg-primary/10">
        <svg
          viewBox="0 0 24 24"
          fill="none"
          className="size-5 text-primary"
          aria-hidden="true"
        >
          <path
            d="M12 2 4 5.5v5.6c0 4.6 3.2 8.9 8 10.4 4.8-1.5 8-5.8 8-10.4V5.5L12 2Z"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinejoin="round"
          />
          <circle cx="12" cy="10.5" r="2.2" fill="currentColor" />
          <path
            d="M8.5 16c.7-1.6 2-2.5 3.5-2.5s2.8.9 3.5 2.5"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinecap="round"
          />
        </svg>
        <span className="absolute inset-0 rounded-lg ring-1 ring-primary/20 transition group-hover:ring-primary/50" />
      </span>
      <span className="text-base font-semibold tracking-tight text-foreground">
        Secure<span className="text-primary">Botics</span>
      </span>
    </Link>
  )
}
