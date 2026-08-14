import { create } from 'zustand'

export interface Toast {
  id: number
  message: string
}

interface ToastStore {
  toasts: Toast[]
  showToast: (message: string) => void
  dismissToast: (id: number) => void
}

let toastId = 0

export const useToastStore = create<ToastStore>()((set) => ({
  toasts: [],

  showToast: (message) => {
    const id = ++toastId

    set((state) => ({
      toasts: [...state.toasts, { id, message }],
    }))

    setTimeout(() => {
      set((state) => ({
        toasts: state.toasts.filter((toast) => toast.id !== id),
      }))
    }, 2600)
  },

  dismissToast: (id) =>
    set((state) => ({
      toasts: state.toasts.filter((toast) => toast.id !== id),
    })),
}))
