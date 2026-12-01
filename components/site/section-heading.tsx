import { cn } from '@/lib/utils'

interface SectionHeadingProps {
  eyebrow: string
  title: string
  description?: string
  as?: 'h1' | 'h2'
  className?: string
  children?: React.ReactNode
}

export function SectionHeading({ eyebrow, title, description, as: Tag = 'h2', className, children }: SectionHeadingProps) {
  return (
    <div className={cn('grid items-end gap-6 lg:grid-cols-[1fr_auto]', className)}>
      <div>
        <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-brand">{eyebrow}</p>
        <Tag className="mt-4 max-w-3xl text-balance text-4xl font-semibold leading-[1.06] tracking-tight lg:text-5xl">
          {title}
        </Tag>
        {description && <p className="mt-5 max-w-2xl text-base leading-relaxed text-steel">{description}</p>}
      </div>
      {children}
    </div>
  )
}
