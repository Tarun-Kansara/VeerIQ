import { useEffect, useMemo } from 'react'

interface ProfileAvatarProps {
  name: string
  image: File | null
  size?: 'small' | 'large'
}

export function ProfileAvatar({
  image,
  name,
  size = 'small',
}: ProfileAvatarProps) {
  const imageUrl = useMemo(
    () => (image ? URL.createObjectURL(image) : null),
    [image],
  )

  useEffect(
    () => () => {
      if (imageUrl) {
        URL.revokeObjectURL(imageUrl)
      }
    },
    [imageUrl],
  )

  const initials = name
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((part) => part.charAt(0))
    .join('')
    .toUpperCase()
  const sizeClasses =
    size === 'large' ? 'size-20 text-xl' : 'size-11 text-sm'

  return (
    <span
      className={`grid shrink-0 place-items-center overflow-hidden rounded-full border border-line bg-surface-raised font-semibold text-lime ${sizeClasses}`}
    >
      {imageUrl ? (
        <img
          alt={`${name} profile`}
          className="size-full object-cover"
          src={imageUrl}
        />
      ) : (
        initials || 'V'
      )}
    </span>
  )
}
