import type { InputHTMLAttributes, ReactNode } from 'react'

interface TextFieldProps extends InputHTMLAttributes<HTMLInputElement> {
  label: string
  error?: string
  hint?: string
  trailing?: ReactNode
}

export function TextField({
  error,
  hint,
  id,
  label,
  trailing,
  ...inputProps
}: TextFieldProps) {
  const hintId = hint ? `${id}-hint` : undefined
  const errorId = error ? `${id}-error` : undefined
  const describedBy = [hintId, errorId].filter(Boolean).join(' ') || undefined

  return (
    <div className="space-y-2">
      <label className="block text-sm font-medium text-copy" htmlFor={id}>
        {label}
      </label>
      <div className="relative">
        <input
          {...inputProps}
          aria-describedby={describedBy}
          aria-invalid={error ? true : undefined}
          className={`min-h-12 w-full rounded-xl border bg-ink-950/70 px-4 py-3 text-sm text-copy outline-none transition placeholder:text-muted/60 focus:border-lime/60 focus:ring-2 focus:ring-lime/10 ${
            error ? 'border-red-400/70' : 'border-line'
          } ${trailing ? 'pr-12' : ''}`}
          id={id}
        />
        {trailing ? (
          <div className="absolute inset-y-0 right-2 flex items-center">
            {trailing}
          </div>
        ) : null}
      </div>
      {hint ? (
        <p className="text-xs leading-5 text-muted" id={hintId}>
          {hint}
        </p>
      ) : null}
      {error ? (
        <p className="text-xs leading-5 text-red-300" id={errorId} role="alert">
          {error}
        </p>
      ) : null}
    </div>
  )
}
