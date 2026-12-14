import type { SelectHTMLAttributes } from 'react'

export interface SelectOption {
  label: string
  value: string
}

interface SelectFieldProps
  extends Omit<SelectHTMLAttributes<HTMLSelectElement>, 'children'> {
  label: string
  options: SelectOption[]
  placeholder: string
  error?: string
}

export function SelectField({
  error,
  id,
  label,
  options,
  placeholder,
  ...selectProps
}: SelectFieldProps) {
  const errorId = error ? `${id}-error` : undefined

  return (
    <div className="space-y-2">
      <label className="block text-sm font-medium text-copy" htmlFor={id}>
        {label}
      </label>
      <select
        {...selectProps}
        aria-describedby={errorId}
        aria-invalid={error ? true : undefined}
        className={`min-h-12 w-full rounded-xl border bg-ink-950/70 px-4 py-3 text-sm text-copy outline-none transition focus:border-lime/60 focus:ring-2 focus:ring-lime/10 ${
          error ? 'border-red-400/70' : 'border-line'
        }`}
        id={id}
      >
        <option value="">{placeholder}</option>
        {options.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>
      {error ? (
        <p className="text-xs leading-5 text-red-300" id={errorId} role="alert">
          {error}
        </p>
      ) : null}
    </div>
  )
}
