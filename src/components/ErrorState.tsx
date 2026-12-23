// ErrorState.tsx
type ErrorStateProps = {
  message?: string
  onRetry?: () => void
}

function ErrorState({
  message = '요청에 실패했습니다. 다시 시도하세요.',
  onRetry,
}: ErrorStateProps) {
  return (
    <div role="alert">
      <p>{message}</p>
      {onRetry && <button onClick={onRetry}>다시 시도</button>}
    </div>
  )
}

export default ErrorState