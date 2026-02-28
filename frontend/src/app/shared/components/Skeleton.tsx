import { HTMLAttributes } from 'react'

interface SkeletonProps extends HTMLAttributes<HTMLDivElement> {
  className?: string
}

export function Skeleton({ className = '', ...props }: SkeletonProps) {
  return (
    <div
      className={`animate-pulse rounded-md bg-[#e5e7eb] dark:bg-[#334155] ${className}`}
      aria-hidden
      {...props}
    />
  )
}

export function SkeletonLines({ count = 3 }: { count?: number }) {
  return (
    <div className="space-y-2" role="presentation">
      {Array.from({ length: count }).map((_, i) => (
        <Skeleton
          key={i}
          className="h-4"
          style={{ width: i === count - 1 && count > 1 ? '75%' : '100%' }}
        />
      ))}
    </div>
  )
}
