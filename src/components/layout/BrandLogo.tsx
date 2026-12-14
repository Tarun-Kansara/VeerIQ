interface BrandLogoProps {
  size?: 'regular' | 'large'
}

export function BrandLogo({ size = 'regular' }: BrandLogoProps) {
  const isLarge = size === 'large'

  return (
    <span
      className={
        isLarge
          ? 'grid size-72 max-h-[80vw] max-w-[80vw] shrink-0 place-items-center rounded-full bg-[#080d1b] ring-1 ring-white/10'
          : 'grid size-16 shrink-0 place-items-center rounded-full bg-[#080d1b] ring-1 ring-white/10'
      }
    >
      <img
        alt="VeerIQ"
        className="h-[70%] w-[70%] object-contain"
        src="/veerIQ-logo.png"
      />
    </span>
  )
}
