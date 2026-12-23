// RatingStars.tsx
type RatingStarsProps = {
  value: number
  onChange?: (value: number) => void   // 있으면 입력용, 없으면 표시용
}

function RatingStars({ value, onChange }: RatingStarsProps) {
  if (!onChange) {
    return (
      <span aria-label={`별점 ${value}점`}>
        {'★'.repeat(value)}
        {'☆'.repeat(5 - value)}
      </span>
    )
  }

  return (
    <span role="group" aria-label="별점 선택">
      {[1, 2, 3, 4, 5].map((n) => (
        <button
          key={n}
          type="button"
          aria-label={`${n}점`}
          aria-pressed={n === value}
          onClick={() => onChange(n)}
        >
          {n <= value ? '★' : '☆'}
        </button>
      ))}
    </span>
  )
}

export default RatingStars