import { CheckCircle2, X } from 'lucide-react'
import { useToastStore } from '../../store/toastStore'

export function ToastContainer() {
  const toasts = useToastStore((state) => state.toasts)
  const dismissToast = useToastStore(
    (state) => state.dismissToast,
  )

  if (toasts.length === 0) {
    return null
  }

  return (
    <div
      aria-live="polite"
      className="pointer-events-none fixed bottom-6 left-1/2 z-[60] flex w-full max-w-sm -translate-x-1/2 flex-col items-center gap-2 px-4"
    >
      {toasts.map((toast) => (
        <div
          key={toast.id}
          className="pointer-events-auto flex w-full items-center gap-3 rounded-2xl border border-zinc-200 bg-white px-4 py-3 shadow-lg"
        >
          <CheckCircle2
            size={20}
            className="shrink-0 text-green-600"
          />

          <p className="flex-1 text-sm font-medium text-zinc-800">
            {toast.message}
          </p>

          <button
            type="button"
            onClick={() => dismissToast(toast.id)}
            aria-label="Fechar notificação"
            className="rounded-full p-1 text-zinc-400 transition hover:bg-zinc-100 hover:text-zinc-700"
          >
            <X size={16} />
          </button>
        </div>
      ))}
    </div>
  )
}
