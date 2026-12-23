// Loading.tsx
type LoadingProps = {
  message?: string
}

function Loading({ message = '불러오는 중...' }: LoadingProps) {
  return <p role="status">{message}</p>
}

export default Loading