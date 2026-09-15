import { cn } from '../lib/utils'

interface TagProps {
  text: string
  className?: string
}

export default function Tag({ text, className }: TagProps) {
  return (
    <span
      className={cn(
        'inline-flex items-center rounded-tag bg-parchment px-3 py-1 text-xs font-medium uppercase tracking-tight text-graphite border border-ash',
        'transition-colors duration-200',
        className
      )}
    >
      {text}
    </span>
  )
}
