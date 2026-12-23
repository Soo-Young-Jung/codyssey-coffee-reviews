// EmptyState.tsx
type EmptyStateProps = {
  message?: string
}

function EmptyState({ message = '표시할 데이터가 없습니다.' }: EmptyStateProps) {
  return <p>{message}</p>
}

export default EmptyState