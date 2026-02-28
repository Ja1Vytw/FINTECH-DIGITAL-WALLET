export type ToastType = 'success' | 'error' | 'info'

export interface ToastOptions {
  type: ToastType
  message: string
  duration?: number
}

type ToastHandler = (options: ToastOptions) => void

let handler: ToastHandler | null = null

export function setToastHandler(h: ToastHandler | null): void {
  handler = h
}

export function showToast(options: ToastOptions | string): void {
  const opts: ToastOptions = typeof options === 'string'
    ? { type: 'info', message: options }
    : options
  if (handler) handler(opts)
}
