import { Eye, EyeOff } from 'lucide-react'
import { useState } from 'react'
import type { InputHTMLAttributes } from 'react'
import { TextField } from '../../../components/ui/TextField'

interface PasswordFieldProps
  extends Omit<InputHTMLAttributes<HTMLInputElement>, 'type'> {
  label: string
  error?: string
  id: string
}

export function PasswordField({
  error,
  id,
  label,
  ...inputProps
}: PasswordFieldProps) {
  const [isVisible, setIsVisible] = useState(false)

  return (
    <TextField
      {...inputProps}
      error={error}
      id={id}
      label={label}
      trailing={
        <button
          aria-label={isVisible ? 'Hide password' : 'Show password'}
          aria-pressed={isVisible}
          className="rounded-md p-2 text-muted transition hover:text-copy focus-visible:outline focus-visible:outline-2 focus-visible:outline-lime"
          onClick={() => setIsVisible((visible) => !visible)}
          type="button"
        >
          {isVisible ? (
            <EyeOff aria-hidden="true" size={17} />
          ) : (
            <Eye aria-hidden="true" size={17} />
          )}
        </button>
      }
      type={isVisible ? 'text' : 'password'}
    />
  )
}
