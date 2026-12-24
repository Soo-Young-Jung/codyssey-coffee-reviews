type ReviewStatsProps = {
  count: number
  average: number
}

function ReviewStats({ count, average }: ReviewStatsProps) {
  return (
    <p>
      리뷰 {count}개 · 평균 별점 {average.toFixed(1)}
    </p>
  )
}

export default ReviewStats