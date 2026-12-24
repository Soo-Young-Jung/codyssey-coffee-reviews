import { useCallback, useEffect, useMemo, useState } from 'react'
import type { ReactNode } from 'react'
import Toast from '../components/Toast'
import { NotificationContext } from './NotificationContext'
import type { NotificationType, ToastMessage } from './NotificationContext'

type NotificationProviderProps = {
  children: ReactNode
}

function NotificationProvider({ children }: NotificationProviderProps) {
  const [toast, setToast] = useState<ToastMessage | null>(null)

  const notify = useCallback((message: string, type: NotificationType = 'success') => {
    setToast({ message, type })
  }, [])

  // 알림이 생기면 3초 뒤에 지움 (새 알림이 오면 타이머를 처음부터 다시 시작)
  useEffect(() => {
    if (!toast) return

    const timer = setTimeout(() => setToast(null), 3000)
    return () => clearTimeout(timer)
  }, [toast])

  const value = useMemo(() => ({ notify }), [notify])

  return (
    <NotificationContext.Provider value={value}>
      {children}
      <Toast toast={toast} />
    </NotificationContext.Provider>
  )
}

export default NotificationProvider