import { useEffect } from 'react'
import { CheckCircle2, AlertCircle, Info } from 'lucide-react'
import type { ToastType } from '@/app/core/services/toastService'

export interface ToastItemProps {
  id: number
  type: ToastType
  message: string
  onDismiss: (id: number) => void
  duration?: number
}

const icons = {
  success: CheckCircle2,
  error: AlertCircle,
  info: Info,
}

const styles: Record<ToastType, string> = {
  success: 'bg-success/10 border-success/30 text-success',
  error: 'bg-danger/10 border-danger/30 text-danger',
  info: 'bg-primary/10 border-primary/30 text-primary',
}

export function ToastItem({ id, type, message, onDismiss, duration = 5000 }: ToastItemProps) {
  const Icon = icons[type]

  useEffect(() => {
    const t = setTimeout(() => onDismiss(id), duration)
    return () => clearTimeout(t)
  }, [id, duration, onDismiss])

  return (
    <div
      role="alert"
      aria-live="polite"
      aria-atomic="true"
      className={`flex items-center gap-3 px-4 py-3 rounded-lg border shadow-lg ${styles[type]} dark:bg-opacity-20`}
    >
      <Icon className="w-5 h-5 flex-shrink-0" aria-hidden />
      <p className="text-sm font-medium flex-1">{message}</p>
    </div>
  )
}
