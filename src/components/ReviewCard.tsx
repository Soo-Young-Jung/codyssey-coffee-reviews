import { memo } from 'react'
import { Link } from 'react-router-dom'
import type { Review } from '../types/review'
import RatingStars from './RatingStars'

type ReviewCardProps = {
  review: Review
}

function ReviewCard({ review }: ReviewCardProps) {

  return (
    <li>
      <Link to={`/reviews/${review.id}`}>
        <h3>{review.name}</h3>
        <p>{review.origin}</p>
        <RatingStars value={review.rating} />
      </Link>
    </li>
  )
}

export default memo(ReviewCard)