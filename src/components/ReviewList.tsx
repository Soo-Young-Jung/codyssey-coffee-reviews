// ReviewList.tsx
import type { Review } from '../types/review'
import ReviewCard from './ReviewCard'

type ReviewListProps = {
  reviews: Review[]
}

function ReviewList({ reviews }: ReviewListProps) {
  return (
    <ul>
      {reviews.map((review) => (
        <ReviewCard key={review.id} review={review} />
      ))}
    </ul>
  )
}

export default ReviewList