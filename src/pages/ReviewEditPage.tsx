import { useNavigate, useParams } from 'react-router-dom'
import ErrorState from '../components/ErrorState'
import Loading from '../components/Loading'
import ReviewForm from '../components/ReviewForm'
import { useReviewDetail } from '../hooks/useReviewDetail'
import { useReviewMutations } from '../hooks/useReviewMutations'
import type { ReviewInput } from '../types/review'
import { useNotification } from '../hooks/useNotification'

function ReviewEditPage() {
  const { id } = useParams<{ id: string }>()
  const navigate = useNavigate()
  const { review, loading, error, refetch } = useReviewDetail(id)
  const { update, submitting, error: submitError } = useReviewMutations()
  const { notify } = useNotification()

  if (loading) return <Loading />
  if (error) return <ErrorState message={error} onRetry={refetch} />
  if (!review) return <ErrorState message="존재하지 않는 리뷰입니다." />

  const handleSubmit = async (values: ReviewInput) => {
    const ok = await update(review.id, values)
    if (ok) {
      notify('리뷰가 수정되었습니다.')
      navigate(`/reviews/${review.id}`)
    }
  }

  return (
    <section>
      <h1>리뷰 수정</h1>
      <ReviewForm
        initialValues={{
          name: review.name,
          origin: review.origin,
          rating: review.rating,
          review: review.review,
        }}
        submitting={submitting}
        submitError={submitError}
        submitLabel="수정 완료"
        onSubmit={handleSubmit}
      />
    </section>
  )
}

export default ReviewEditPage