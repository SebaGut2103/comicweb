interface BadgeProps {
  variant?: 'primary' | 'secondary' | 'accent' | 'success'
  children: React.ReactNode
}

export function Badge({ variant = 'primary', children }: BadgeProps) {
  const variantClasses = {
    primary: 'bg-comic-red text-background',
    secondary: 'bg-comic-yellow text-background',
    accent: 'bg-comic-blue text-foreground',
    success: 'bg-green-500 text-background',
  }

  return (
    <span className={`inline-flex rotate-[-2deg] items-center rounded-md px-2 py-1 text-xs font-bold uppercase tracking-wider ${variantClasses[variant]}`}>
      {children}
    </span>
  )
}