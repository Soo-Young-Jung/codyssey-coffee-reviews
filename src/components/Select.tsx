// Select.tsx
type SelectProps = {
  label: string
  name: string
  value: string
  options: readonly string[]
  onChange: (value: string) => void
  error?: string
  placeholder?: string
}

function Select({
  label,
  name,
  value,
  options,
  onChange,
  error,
  placeholder = '선택하세요',
}: SelectProps) {
  return (
    <div>
      <label htmlFor={name}>{label}</label>
      <select
        id={name}
        name={name}
        value={value}
        aria-invalid={!!error}
        onChange={(e) => onChange(e.target.value)}
      >
        <option value="">{placeholder}</option>
        {options.map((option) => (
          <option key={option} value={option}>
            {option}
          </option>
        ))}
      </select>
      {error && <p role="alert" style={{ color: 'crimson' }}>{error}</p>}
    </div>
  )
}

export default Select