import { useState } from 'react'
import { ORIGINS } from '../lib/constants'
import type { Origin } from '../lib/constants'
import type { ReviewInput } from '../types/review'
import Button from './Button'
import Input from './Input'
import RatingStars from './RatingStars'
import Select from './Select'

// 폼 안에서 쓰는 입력값 (아직 선택 전이라 origin은 빈 문자열 가능)
type FormValues = {
  name: string
  origin: string
  rating: number
  review: string
}

type FormErrors = Partial<Record<keyof FormValues, string>>

type ReviewFormProps = {
  initialValues?: ReviewInput      // 있으면 수정, 없으면 등록
  submitting: boolean
  submitError?: string | null
  submitLabel?: string
  onSubmit: (values: ReviewInput) => void | Promise<void>
}

const EMPTY_VALUES: FormValues = { name: '', origin: '', rating: 0, review: '' }

function validate(values: FormValues): FormErrors {
  const errors: FormErrors = {}
  if (!values.name.trim()) errors.name = '커피명을 입력하세요.'
  if (!values.origin) errors.origin = '원산지를 선택하세요.'
  if (values.rating < 1) errors.rating = '별점을 선택하세요.'
  if (!values.review.trim()) errors.review = '후기를 입력하세요.'
  return errors
}

function ReviewForm({
  initialValues,
  submitting,
  submitError,
  submitLabel = '저장',
  onSubmit,
}: ReviewFormProps) {
  const [values, setValues] = useState<FormValues>(initialValues ?? EMPTY_VALUES)
  const [errors, setErrors] = useState<FormErrors>({})

  // 한 필드를 바꾸고, 그 필드의 에러 메시지는 지움
  function setField<K extends keyof FormValues>(key: K, value: FormValues[K]) {
    setValues((prev) => ({ ...prev, [key]: value }))
    setErrors((prev) => ({ ...prev, [key]: undefined }))
  }

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()   // 브라우저 기본 제출(페이지 새로고침) 막기

    const found = validate(values)
    setErrors(found)
    if (Object.keys(found).length > 0) return   // 에러가 있으면 제출하지 않음

    await onSubmit({
      name: values.name.trim(),
      origin: values.origin as Origin,
      rating: values.rating,
      review: values.review.trim(),
    })
  }

  return (
    <form onSubmit={handleSubmit} noValidate>
      {submitError && <p role="alert" style={{ color: 'crimson' }}>{submitError}</p>}

      <Input
        label="커피명"
        name="name"
        value={values.name}
        onChange={(v) => setField('name', v)}
        error={errors.name}
        placeholder="예: 예가체프 G1"
      />

      <Select
        label="원산지"
        name="origin"
        value={values.origin}
        options={ORIGINS}
        onChange={(v) => setField('origin', v)}
        error={errors.origin}
      />

      <div>
        <span>별점</span>
        <RatingStars value={values.rating} onChange={(v) => setField('rating', v)} />
        {errors.rating && <p role="alert" style={{ color: 'crimson' }}>{errors.rating}</p>}
      </div>

      <Input
        label="후기"
        name="review"
        value={values.review}
        onChange={(v) => setField('review', v)}
        error={errors.review}
        placeholder="맛, 향, 산미 등을 자유롭게 적어 보세요."
        multiline
      />

      <Button type="submit" disabled={submitting}>
        {submitting ? '저장 중...' : submitLabel}
      </Button>
    </form>
  )
}

export default ReviewForm