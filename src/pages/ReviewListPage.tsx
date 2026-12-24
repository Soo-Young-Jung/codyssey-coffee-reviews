import { useMemo, useState } from 'react'
import EmptyState from '../components/EmptyState'
import ErrorState from '../components/ErrorState'
import Loading from '../components/Loading'
import OriginFilter from '../components/OriginFilter'
import ReviewList from '../components/ReviewList'
import ReviewStats from '../components/ReviewStats'
import { useReviews } from '../hooks/useReviews'

function ReviewListPage() {
  const [origin, setOrigin] = useState('')
  const { reviews, loading, error, refetch } = useReviews(origin || undefined)

  // reviews가 바뀔 때만 다시 계산
  const stats = useMemo(() => {
    if (reviews.length === 0) return null

    const total = reviews.reduce((sum, review) => sum + review.rating, 0)
    return { count: reviews.length, average: total / reviews.length }
  }, [reviews])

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
      {!loading && !error && stats && (
        <ReviewStats count={stats.count} average={stats.average} />
      )}
      {renderContent()}
    </section>
  )
}

export default ReviewListPage