import { Link, useNavigate, useParams } from 'react-router-dom'
import Button from '../components/Button'
import ErrorState from '../components/ErrorState'
import Loading from '../components/Loading'
import RatingStars from '../components/RatingStars'
import { useReviewDetail } from '../hooks/useReviewDetail'
import { useReviewMutations } from '../hooks/useReviewMutations'
import { useNotification } from '../hooks/useNotification'

function ReviewDetailPage() {
  const { id } = useParams<{ id: string }>()
  const navigate = useNavigate()
  const { review, loading, error, refetch } = useReviewDetail(id)
  const { remove, submitting, error: deleteError } = useReviewMutations()
  const { notify } = useNotification()

  if (loading) return <Loading />
  if (error) return <ErrorState message={error} onRetry={refetch} />
  if (!review) return <ErrorState message="존재하지 않는 리뷰입니다." />

  const handleDelete = async () => {
    if (!window.confirm('이 리뷰를 삭제할까요?')) return
    const ok = await remove(review.id)
    if (ok) {
      notify('리뷰가 삭제되었습니다.')
      navigate('/reviews')
    }
  }

  return (
    <article>
      <h1>{review.name}</h1>
      <p>원산지: {review.origin}</p>
      <RatingStars value={review.rating} />
      <p>{review.review}</p>
      <p>작성일: {new Date(review.created_at).toLocaleDateString('ko-KR')}</p>

      {deleteError && <p role="alert" style={{ color: 'crimson' }}>{deleteError}</p>}

      <div className="actions">
        <Link to={`/reviews/${review.id}/edit`}>수정</Link>
        <Button variant="danger" disabled={submitting} onClick={handleDelete}>
          {submitting ? '삭제 중...' : '삭제'}
        </Button>
        <Link to="/reviews">목록으로</Link>
      </div>
    </article>
  )
}

export default ReviewDetailPage