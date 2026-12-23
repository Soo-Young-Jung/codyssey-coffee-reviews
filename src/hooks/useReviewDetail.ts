import { useCallback, useEffect, useState } from 'react'
import { supabase } from '../lib/supabase'
import type { Review } from '../types/review'

export function useReviewDetail(id: string | undefined) {
  const [review, setReview] = useState<Review | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [reloadKey, setReloadKey] = useState(0)

  useEffect(() => {
    let ignore = false

    async function fetchReview() {
      setLoading(true)
      setError(null)

      // 주소의 id는 문자열이므로 숫자로 바꿔 검사
      const reviewId = Number(id)
      if (!id || !Number.isInteger(reviewId)) {
        setReview(null)
        setError('잘못된 주소입니다.')
        setLoading(false)
        return
      }

      const { data, error } = await supabase
        .from('coffee_reviews')
        .select('*')
        .eq('id', reviewId)
        .maybeSingle()

      if (ignore) return

      if (error) {
        setReview(null)
        setError('요청에 실패했습니다. 다시 시도하세요.')
      } else if (!data) {
        setReview(null)
        setError('존재하지 않는 리뷰입니다.')
      } else {
        setReview(data as Review)
      }
      setLoading(false)
    }

    fetchReview()

    return () => {
      ignore = true
    }
  }, [id, reloadKey])

  const refetch = useCallback(() => setReloadKey((k) => k + 1), [])

  return { review, loading, error, refetch }
}