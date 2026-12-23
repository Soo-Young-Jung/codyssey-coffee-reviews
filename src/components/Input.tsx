// Input.tsx
type InputProps = {
  label: string
  name: string
  value: string
  onChange: (value: string) => void
  error?: string
  placeholder?: string
  multiline?: boolean   // true이면 여러 줄 입력창(textarea)
}

function Input({
  label,
  name,
  value,
  onChange,
  error,
  placeholder,
  multiline = false,
}: InputProps) {
  return (
    <div>
      <label htmlFor={name}>{label}</label>
      {multiline ? (
        <textarea
          id={name}
          name={name}
          value={value}
          placeholder={placeholder}
          rows={4}
          aria-invalid={!!error}
          onChange={(e) => onChange(e.target.value)}
        />
      ) : (
        <input
          id={name}
          name={name}
          value={value}
          placeholder={placeholder}
          aria-invalid={!!error}
          onChange={(e) => onChange(e.target.value)}
        />
      )}
      {error && <p role="alert" style={{ color: 'crimson' }}>{error}</p>}
    </div>
  )
}

export default Input