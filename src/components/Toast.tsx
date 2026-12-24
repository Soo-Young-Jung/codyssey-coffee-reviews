import type { ToastMessage } from '../context/NotificationContext'

type ToastProps = {
  toast: ToastMessage | null
}

function Toast({ toast }: ToastProps) {
  if (!toast) return null

  return (
    <div className="toast" data-type={toast.type} role="status">
      {toast.message}
    </div>
  )
}

export default Toast