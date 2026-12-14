import { ImagePlus, UserRound } from 'lucide-react'
import { useEffect, useMemo } from 'react'
import type { ChangeEvent } from 'react'

interface ProfileImagePickerProps {
  value: File | null
  error?: string
  onChange: (file: File | null) => void
}

export function ProfileImagePicker({
  error,
  onChange,
  value,
}: ProfileImagePickerProps) {
  const previewUrl = useMemo(
    () => (value ? URL.createObjectURL(value) : null),
    [value],
  )

  useEffect(
    () => () => {
      if (previewUrl) {
        URL.revokeObjectURL(previewUrl)
      }
    },
    [previewUrl],
  )

  function handleChange(event: ChangeEvent<HTMLInputElement>) {
    onChange(event.target.files?.[0] ?? null)
  }

  return (
    <div className="space-y-2">
      <span className="block text-sm font-medium text-copy">
        Profile image <span className="font-normal text-muted">(optional)</span>
      </span>
      <div className="flex flex-wrap items-center gap-4">
        <div className="grid size-16 place-items-center overflow-hidden rounded-2xl border border-line bg-surface-raised text-muted">
          {previewUrl ? (
            <img
              alt="Selected profile preview"
              className="size-full object-cover"
              src={previewUrl}
            />
          ) : (
            <UserRound aria-hidden="true" size={25} />
          )}
        </div>
        <div>
          <label
            className="inline-flex min-h-10 cursor-pointer items-center gap-2 rounded-lg border border-line bg-surface-raised px-3 text-sm font-medium text-copy transition hover:border-muted/50 focus-within:outline focus-within:outline-2 focus-within:outline-lime"
            htmlFor="profile-image"
          >
            <ImagePlus aria-hidden="true" className="text-lime" size={16} />
            Choose image
            <input
              accept="image/*"
              className="sr-only"
              id="profile-image"
              onChange={handleChange}
              type="file"
            />
          </label>
          <p className="mt-2 text-xs text-muted">
            Image stays in app memory; it is not uploaded.
          </p>
        </div>
      </div>
      {error ? (
        <p className="text-xs leading-5 text-red-300" role="alert">
          {error}
        </p>
      ) : null}
    </div>
  )
}
