// src/types/item.ts
export type Item = {
  id: number
  title: string
  content: string
  created_at: string
}

// 등록 시에는 id, created_at이 DB에서 자동 생성되므로 제외
export type ItemInput = Pick<Item, 'title' | 'content'>