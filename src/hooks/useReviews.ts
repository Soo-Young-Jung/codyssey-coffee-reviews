import { useCallback, useEffect, useState } from 'react'
import { supabase } from '../lib/supabase'
import type { Review } from '../types/review'

export function useReviews(origin?: string) {
  const [reviews, setReviews] = useState<Review[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [reloadKey, setReloadKey] = useState(0)

  useEffect(() => {
    let ignore = false   // 이 이펙트가 낡은(오래된) 것인지 표시

    async function fetchReviews() {
      setLoading(true)
      setError(null)

      let query = supabase
        .from('coffee_reviews')
        .select('*')
        .order('created_at', { ascending: false })

      if (origin) {
        query = query.eq('origin', origin)
      }

      const { data, error } = await query
      if (ignore) return   // 이미 다른 요청으로 넘어갔다면 결과를 버림

      if (error) {
        setError('요청에 실패했습니다. 다시 시도하세요.')
      } else {
        setReviews((data ?? []) as Review[])
      }
      setLoading(false)
    }

    fetchReviews()

    return () => {
      ignore = true   // 클린업: 의존성이 바뀌거나 언마운트될 때 실행
    }
  }, [origin, reloadKey])

  const refetch = useCallback(() => setReloadKey((k) => k + 1), [])

  return { reviews, loading, error, refetch }
}