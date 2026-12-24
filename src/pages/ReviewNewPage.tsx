import { useNavigate } from 'react-router-dom'
import ReviewForm from '../components/ReviewForm'
import { useReviewMutations } from '../hooks/useReviewMutations'
import type { ReviewInput } from '../types/review'
import { useNotification } from '../hooks/useNotification'

function ReviewNewPage() {
  const navigate = useNavigate()
  const { notify } = useNotification()
  const { create, submitting, error } = useReviewMutations()

  async function handleSubmit(values: ReviewInput) {
    const created = await create(values)
    if (created) {
      notify('리뷰가 등록되었습니다.')
      navigate(`/reviews/${created.id}`)
    }
  }

  return (
    <section>
      <h1>리뷰 작성</h1>
      <ReviewForm
        submitting={submitting}
        submitError={error}
        submitLabel="등록"
        onSubmit={handleSubmit}
      />
    </section>
  )
}

export default ReviewNewPage