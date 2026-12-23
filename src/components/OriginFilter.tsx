import { ORIGINS } from '../lib/constants'

type OriginFilterProps = {
  selected: string                    // '' 이면 전체
  onChange: (origin: string) => void
}

function OriginFilter({ selected, onChange }: OriginFilterProps) {
  const items = ['', ...ORIGINS]   // 맨 앞에 '전체'를 뜻하는 빈 문자열

  return (
    <div role="group" aria-label="원산지 필터" style={{ display: 'flex', gap: '8px' }}>
      {items.map((origin) => (
        <button
          key={origin || 'all'}
          type="button"
          aria-pressed={selected === origin}
          style={{ fontWeight: selected === origin ? 'bold' : 'normal' }}
          onClick={() => onChange(origin)}
        >
          {origin || '전체'}
        </button>
      ))}
    </div>
  )
}

export default OriginFilter