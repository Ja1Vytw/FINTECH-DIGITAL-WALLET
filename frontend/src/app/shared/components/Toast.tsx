import { useEffect } from 'react'
import { CheckCircle2, AlertCircle, Info, X } from 'lucide-react'
import type { ToastItem, ToastVariant } from '@/app/core/context/ToastContext'

interface ToastProps {
  item: ToastItem
  onDismiss: (id: string) => void
}

const variantConfig: Record<ToastVariant, { icon: React.ReactNode; className: string }> = {
  success: {
    icon: <CheckCircle2 className="w-5 h-5 flex-shrink-0" aria-hidden />,
    className: 'bg-success/10 border-success/30 text-success dark:bg-success/20 dark:border-success/40',
  },
  error: {
    icon: <AlertCircle className="w-5 h-5 flex-shrink-0" aria-hidden />,
    className: 'bg-danger/10 border-danger/30 text-danger dark:bg-danger/20 dark:border-danger/40',
  },
  info: {
    icon: <Info className="w-5 h-5 flex-shrink-0" aria-hidden />,
    className: 'bg-primary/10 border-primary/30 text-primary dark:bg-primary/20 dark:border-primary/40',
  },
}

export function Toast({ item, onDismiss }: ToastProps) {
  const config = variantConfig[item.variant]

  useEffect(() => {
    const el = document.getElementById(`toast-${item.id}`)
    if (el) el.focus({ preventScroll: true })
  }, [item.id])

  return (
    <div
      id={`toast-${item.id}`}
      role="alert"
      aria-live="polite"
      aria-atomic="true"
      className={`flex items-start gap-3 p-4 rounded-lg border shadow-lg ${config.className}`}
      tabIndex={-1}
    >
      {config.icon}
      <p className="flex-1 min-w-0 text-sm font-medium">{item.message}</p>
      <button
        type="button"
        onClick={() => onDismiss(item.id)}
        className="p-1 rounded hover:opacity-80 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-transparent"
        aria-label="Fechar notificação"
      >
        <X className="w-4 h-4" aria-hidden />
      </button>
    </div>
  )
}

interface ToastContainerProps {
  toasts: ToastItem[]
  onDismiss: (id: string) => void
}

export function ToastContainer({ toasts, onDismiss }: ToastContainerProps) {
  if (toasts.length === 0) return null

  return (
    <div
      className="fixed top-4 right-4 z-[100] flex flex-col gap-2 max-w-md w-full px-4 sm:px-0"
      aria-label="Notificações"
    >
      {toasts.map((item) => (
        <Toast key={item.id} item={item} onDismiss={onDismiss} />
      ))}
    </div>
  )
}
