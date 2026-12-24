import { createContext } from 'react'

export type NotificationType = 'success' | 'error'

export type ToastMessage = {
  message: string
  type: NotificationType
}

export type NotificationContextValue = {
  notify: (message: string, type?: NotificationType) => void
}

// 기본값 null: Provider 밖에서 쓰면 null이 되어 훅에서 감지할 수 있음
export const NotificationContext = createContext<NotificationContextValue | null>(null)