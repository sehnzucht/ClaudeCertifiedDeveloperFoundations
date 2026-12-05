import { cn } from '@/lib/utils'

interface BrandLogoProps {
  className?: string
  size?: number
}

/** CCDV-F study guide mark (open book) — not tied to any framework branding */
export function BrandLogo({ className, size = 24 }: BrandLogoProps) {
  return (
    <svg
      aria-hidden
      className={cn('shrink-0', className)}
      fill="none"
      height={size}
      viewBox="0 0 32 32"
      width={size}
      xmlns="http://www.w3.org/2000/svg"
    >
      <rect fill="#071B2B" height="32" rx="6" width="32" />
      <path
        d="M9 9.5c0-1.1.9-2 2-2h4.5v17H11c-1.1 0-2-.9-2-2v-13Z"
        fill="#167D8D"
      />
      <path
        d="M16.5 7.5H21c1.1 0 2 .9 2 2v13c0 1.1-.9 2-2 2h-4.5V7.5Z"
        fill="#B9E4E8"
      />
      <path d="M16 7.5v17" stroke="#071B2B" strokeWidth="1.25" />
      <path
        d="M11 11.5h3M11 14.5h3M19 11.5h3M19 14.5h3"
        stroke="#071B2B"
        strokeLinecap="round"
        strokeOpacity="0.35"
        strokeWidth="1"
      />
    </svg>
  )
}