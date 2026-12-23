import { useNavigate } from 'react-router-dom'
import ReviewForm from '../components/ReviewForm'
import { useReviewMutations } from '../hooks/useReviewMutations'
import type { ReviewInput } from '../types/review'

function ReviewNewPage() {
  const navigate = useNavigate()
  const { create, submitting, error } = useReviewMutations()

  async function handleSubmit(values: ReviewInput) {
    const created = await create(values)
    if (created) {
      navigate(`/reviews/${created.id}`)   // 저장 성공 → 상세 페이지로 이동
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