export function PoseSkeletonOverlay() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 grid place-items-center overflow-hidden"
    >
      <svg
        className="h-[88%] max-h-[34rem] w-auto opacity-70"
        fill="none"
        viewBox="0 0 200 400"
      >
        <g
          stroke="#c4f34b"
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth="3"
        >
          <circle cx="100" cy="38" r="20" />
          <path d="M100 58v106m0-78-42 26-18 62m60-88 42 26 18 62M100 164l-32 84-8 90m40-174 32 84 8 90" />
        </g>
        <g fill="#62d7e5" stroke="#080d0e" strokeWidth="2">
          <circle cx="100" cy="78" r="5" />
          <circle cx="58" cy="112" r="5" />
          <circle cx="142" cy="112" r="5" />
          <circle cx="40" cy="174" r="5" />
          <circle cx="160" cy="174" r="5" />
          <circle cx="100" cy="164" r="5" />
          <circle cx="68" cy="248" r="5" />
          <circle cx="132" cy="248" r="5" />
          <circle cx="60" cy="338" r="5" />
          <circle cx="140" cy="338" r="5" />
        </g>
      </svg>
      <span className="absolute bottom-3 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full border border-lime/25 bg-ink-950/75 px-3 py-1 text-[10px] font-medium tracking-[0.12em] text-lime backdrop-blur">
        POSE GUIDE PLACEHOLDER · NOT TRACKING
      </span>
    </div>
  )
}
