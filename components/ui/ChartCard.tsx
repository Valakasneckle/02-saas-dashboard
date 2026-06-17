import { cn } from '@/lib/utils'
import { ReactNode } from 'react'
import { Card, CardDescription, CardHeader, CardTitle } from './Card'

interface ChartCardProps {
  title: string
  description?: string
  action?: ReactNode
  children: ReactNode
  className?: string
  bodyClassName?: string
}

export function ChartCard({
  title,
  description,
  action,
  children,
  className,
  bodyClassName,
}: ChartCardProps) {
  return (
    <Card className={cn('flex flex-col', className)} padding="none">
      <div className="p-6 pb-2">
        <CardHeader className="mb-0">
          <div>
            <CardTitle>{title}</CardTitle>
            {description && (
              <CardDescription className="mt-0.5">{description}</CardDescription>
            )}
          </div>
          {action && <div className="shrink-0">{action}</div>}
        </CardHeader>
      </div>
      <div className={cn('p-6 pt-4 flex-1', bodyClassName)}>{children}</div>
    </Card>
  )
}
