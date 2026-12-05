import { cva, type VariantProps } from 'class-variance-authority'
import * as React from 'react'

import { cn } from '@/lib/utils'

const badgeVariants = cva(
  'inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-medium transition-colors',
  {
    defaultVariants: {
      variant: 'default',
    },
    variants: {
      variant: {
        aqua: 'border-teal/30 bg-aqua/40 text-navy',
        default: 'border-transparent bg-teal text-white',
        outline: 'border-teal/40 text-teal',
        success: 'border-transparent bg-quiz-correct-bg text-quiz-correct',
        wrong: 'border-transparent bg-quiz-wrong-bg text-quiz-wrong',
      },
    },
  },
)

export interface BadgeProps
  extends React.HTMLAttributes<HTMLDivElement>,
    VariantProps<typeof badgeVariants> {}

function Badge({ className, variant, ...props }: BadgeProps) {
  return <div className={cn(badgeVariants({ className, variant }))} {...props} />
}

export { Badge, badgeVariants }