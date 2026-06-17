import { cn, getInitials } from '@/lib/utils'

const colorPalette = [
  'bg-blue-500 text-white',
  'bg-violet-500 text-white',
  'bg-emerald-500 text-white',
  'bg-amber-500 text-white',
  'bg-rose-500 text-white',
  'bg-cyan-500 text-white',
  'bg-indigo-500 text-white',
  'bg-fuchsia-500 text-white',
]

function getColorFromName(name: string): string {
  let hash = 0
  for (let i = 0; i < name.length; i++) {
    hash = name.charCodeAt(i) + ((hash << 5) - hash)
  }
  return colorPalette[Math.abs(hash) % colorPalette.length]
}

interface UserAvatarProps {
  name: string
  size?: 'xs' | 'sm' | 'md' | 'lg' | 'xl'
  className?: string
  showName?: boolean
  subtitle?: string
  src?: string
}

const sizeMap = {
  xs: { avatar: 'w-6 h-6 text-xs', text: 'text-xs' },
  sm: { avatar: 'w-8 h-8 text-sm', text: 'text-sm' },
  md: { avatar: 'w-9 h-9 text-sm', text: 'text-sm' },
  lg: { avatar: 'w-11 h-11 text-base', text: 'text-base' },
  xl: { avatar: 'w-14 h-14 text-xl', text: 'text-lg' },
}

export function UserAvatar({
  name,
  size = 'md',
  className,
  showName = false,
  subtitle,
  src,
}: UserAvatarProps) {
  const initials = getInitials(name)
  const color = getColorFromName(name)
  const sizes = sizeMap[size]

  return (
    <div className={cn('flex items-center gap-3', className)}>
      <div
        className={cn(
          'rounded-full flex items-center justify-center font-semibold shrink-0 select-none',
          sizes.avatar,
          color
        )}
      >
        {src ? (
          <img src={src} alt={name} className="w-full h-full rounded-full object-cover" />
        ) : (
          initials
        )}
      </div>
      {showName && (
        <div className="min-w-0">
          <p className={cn('font-medium text-slate-900 dark:text-slate-100 truncate', sizes.text)}>
            {name}
          </p>
          {subtitle && (
            <p className="text-xs text-slate-500 dark:text-slate-400 truncate">{subtitle}</p>
          )}
        </div>
      )}
    </div>
  )
}

export function AvatarGroup({
  names,
  max = 4,
  size = 'sm',
}: {
  names: string[]
  max?: number
  size?: 'xs' | 'sm' | 'md'
}) {
  const visible = names.slice(0, max)
  const overflow = names.length - max

  return (
    <div className="flex items-center -space-x-2">
      {visible.map((name) => (
        <div
          key={name}
          title={name}
          className={cn(
            'rounded-full border-2 border-white dark:border-slate-900 flex items-center justify-center font-semibold text-white shrink-0',
            sizeMap[size].avatar,
            getColorFromName(name)
          )}
        >
          {getInitials(name)}
        </div>
      ))}
      {overflow > 0 && (
        <div
          className={cn(
            'rounded-full border-2 border-white dark:border-slate-900 flex items-center justify-center bg-slate-200 dark:bg-slate-700 text-slate-600 dark:text-slate-300 font-medium text-xs shrink-0',
            sizeMap[size].avatar
          )}
        >
          +{overflow}
        </div>
      )}
    </div>
  )
}
