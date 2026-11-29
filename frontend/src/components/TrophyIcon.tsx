interface Props {
  variant?: 'full' | 'simple'
  width: number
  height: number
  strokeWidth: number
  color: string
}

/** 트로피 라인 아이콘 (장식용) */
export default function TrophyIcon({ variant = 'full', width, height, strokeWidth, color }: Props) {
  return (
    <svg
      width={width}
      height={height}
      viewBox="0 0 72 88"
      fill="none"
      stroke="currentColor"
      strokeWidth={strokeWidth}
      style={{ color }}
      aria-hidden="true"
    >
      <path d="M18 6h36v20c0 10-8 18-18 18S18 36 18 26V6z" />
      {variant === 'full' && (
        <>
          <path d="M18 12H6v6c0 7 5 12 12 12" />
          <path d="M54 12h12v6c0 7-5 12-12 12" />
        </>
      )}
      <path d="M36 44v16" />
      <path d="M24 60h24l4 12H20l4-12z" />
      {variant === 'full' && <path d="M16 80h40" />}
    </svg>
  )
}
