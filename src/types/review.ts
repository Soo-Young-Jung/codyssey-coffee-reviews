import type { Origin } from '../lib/constants'

export type Review = {
  id: number
  name: string
  origin: Origin
  rating: number
  review: string
  created_at: string
}

export type ReviewInput = Pick<Review, 'name' | 'origin' | 'rating' | 'review'>