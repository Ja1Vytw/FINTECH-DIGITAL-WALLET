import { useState, useEffect, useCallback } from 'react'
import { ToastItem } from './Toast'
import { setToastHandler, showToast, type ToastOptions } from '@/app/core/services/toastService'

interface ToastState extends ToastOptions {
  id: number
}

export function ToastContainer() {
  const [toasts, setToasts] = useState<ToastState[]>([])

  useEffect(() => {
    setToastHandler((opts) => {
      setToasts((prev) => [...prev, { ...opts, id: Date.now() }])
    })
    return () => setToastHandler(null)
  }, [])

  const dismiss = useCallback((id: number) => {
    setToasts((prev) => prev.filter((t) => t.id !== id))
  }, [])

  return (
    <div
      className="fixed bottom-20 left-4 right-4 z-[100] flex flex-col gap-2 pointer-events-none lg:bottom-4 lg:left-auto lg:right-4 lg:max-w-sm"
      aria-label="Notificações"
    >
      {toasts.map((t) => (
        <ToastItem
          key={t.id}
          id={t.id}
          type={t.type}
          message={t.message}
          duration={t.duration}
          onDismiss={dismiss}
        />
      ))}
    </div>
  )
}

export { showToast }
