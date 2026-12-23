// Button.tsx
import type { ReactNode } from 'react'

type ButtonProps = {
  children: ReactNode
  type?: 'button' | 'submit'
  variant?: 'primary' | 'danger'
  disabled?: boolean
  onClick?: () => void
}

function Button({
  children,
  type = 'button',
  variant = 'primary',
  disabled = false,
  onClick,
}: ButtonProps) {
  return (
    <button type={type} data-variant={variant} disabled={disabled} onClick={onClick}>
      {children}
    </button>
  )
}

export default Button