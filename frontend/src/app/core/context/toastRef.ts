import type { ToastVariant } from './ToastContext'

type AddToastFn = (message: string, variant?: ToastVariant) => void

let addToastRef: AddToastFn | null = null

export function setToastRef(fn: AddToastFn | null) {
  addToastRef = fn
}

export function getToastRef(): AddToastFn | null {
  return addToastRef
}
