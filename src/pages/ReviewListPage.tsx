import { useState } from 'react'
import EmptyState from '../components/EmptyState'
import ErrorState from '../components/ErrorState'
import Loading from '../components/Loading'
import OriginFilter from '../components/OriginFilter'
import ReviewList from '../components/ReviewList'
import { useReviews } from '../hooks/useReviews'

function ReviewListPage() {
  const [origin, setOrigin] = useState('')   // '' = 전체
  const { reviews, loading, error, refetch } = useReviews(origin || undefined)

  function renderContent() {
    if (loading) return <Loading />
    if (error) return <ErrorState message={error} onRetry={refetch} />
    if (reviews.length === 0) {
      return <EmptyState message={origin ? `${origin} 원산지의 리뷰가 없습니다.` : undefined} />
    }
    return <ReviewList reviews={reviews} />
  }

  return (
    <section>
      <h1>리뷰 목록</h1>
      <OriginFilter selected={origin} onChange={setOrigin} />
      {renderContent()}
    </section>
  )
}

export default ReviewListPage