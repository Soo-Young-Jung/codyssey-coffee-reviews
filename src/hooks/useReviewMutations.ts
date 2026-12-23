import { useState } from 'react'
import { supabase } from '../lib/supabase'
import type { Review, ReviewInput } from '../types/review'

export function useReviewMutations() {
  const [submitting, setSubmitting] = useState(false)
  const [error, setError] = useState<string | null>(null)

  async function create(input: ReviewInput): Promise<Review | null> {
    setSubmitting(true)
    setError(null)

    const { data, error } = await supabase
      .from('coffee_reviews')
      .insert(input)
      .select()
      .single()

    setSubmitting(false)

    if (error) {
      setError('저장에 실패했습니다. 다시 시도하세요.')
      return null
    }
    return data as Review
  }

  async function update(id: number, input: ReviewInput): Promise<boolean> {
    setSubmitting(true)
    setError(null)

    const { data, error } = await supabase
      .from('coffee_reviews')
      .update(input)
      .eq('id', id)
      .select()
      .maybeSingle()

    setSubmitting(false)

    if (error || !data) {
      setError('수정에 실패했습니다. 다시 시도하세요.')
      return false
    }
    return true
  }

  async function remove(id: number): Promise<boolean> {
    setSubmitting(true)
    setError(null)

    const { data, error } = await supabase
      .from('coffee_reviews')
      .delete()
      .eq('id', id)
      .select()

    setSubmitting(false)

    if (error || !data || data.length === 0) {
      setError('삭제에 실패했습니다. 다시 시도하세요.')
      return false
    }
    return true
  }

  return { create, update, remove, submitting, error }
}