import type { ChangeEvent } from 'react'

interface ChoiceCardProps {
  type: 'radio' | 'checkbox'
  name: string
  value: string
  label: string
  description?: string
  checked: boolean
  onChange: (value: string, checked: boolean) => void
}

export function ChoiceCard({
  checked,
  description,
  label,
  name,
  onChange,
  type,
  value,
}: ChoiceCardProps) {
  function handleChange(event: ChangeEvent<HTMLInputElement>) {
    onChange(value, event.target.checked)
  }

  return (
    <label
      className={`flex min-h-14 cursor-pointer items-start gap-3 rounded-xl border p-4 transition focus-within:ring-2 focus-within:ring-lime/30 ${
        checked
          ? 'border-lime/50 bg-lime/5'
          : 'border-line bg-ink-950/30 hover:border-muted/50'
      }`}
    >
      <input
        checked={checked}
        className="mt-0.5 size-4 shrink-0 accent-lime"
        name={name}
        onChange={handleChange}
        type={type}
        value={value}
      />
      <span className="min-w-0">
        <span className="block text-sm font-medium text-copy">{label}</span>
        {description ? (
          <span className="mt-1 block text-xs leading-5 text-muted">
            {description}
          </span>
        ) : null}
      </span>
    </label>
  )
}
