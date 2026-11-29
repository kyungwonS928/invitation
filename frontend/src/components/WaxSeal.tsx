// 밀랍(왁스) 봉인 — 울퉁불퉁한 가장자리 + 눌린 테두리 + 양각 트로피
const BLOB =
  'M98.0 50.0 C97.8 55.4 95.4 60.7 93.7 65.9 C92.0 71.2 90.9 77.4 87.5 81.5 C84.2 85.6 78.4 88.0 73.5 90.7 C68.6 93.4 63.7 97.1 58.4 97.8 C53.2 98.4 47.5 95.8 42.1 94.8 C36.7 93.8 31.0 93.7 26.0 91.6 C21.0 89.4 15.3 86.1 12.1 81.8 C8.9 77.5 8.5 71.0 6.8 65.7 C5.1 60.4 2.2 55.3 2.0 50.0 C1.8 44.7 4.1 39.2 5.8 33.9 C7.6 28.7 9.0 22.5 12.5 18.5 C15.9 14.5 21.9 12.4 26.7 9.7 C31.6 7.0 36.3 3.3 41.6 2.2 C46.8 1.2 52.8 2.3 58.2 3.2 C63.7 4.1 70.0 4.7 74.5 7.6 C79.0 10.4 81.8 16.1 85.2 20.4 C88.7 24.8 93.0 28.7 95.1 33.6 C97.2 38.5 98.2 44.6 98.0 50.0Z'

// 트로피 (viewBox 72x88 → 중앙 34x42 영역에 배치)
const TROPHY = (
  <g transform="translate(33 29) scale(0.47)">
    <path d="M18 6h36v20c0 10-8 18-18 18S18 36 18 26V6z" />
    <path d="M18 12H6v6c0 7 5 12 12 12" />
    <path d="M54 12h12v6c0 7-5 12-12 12" />
    <path d="M36 44v16" />
    <path d="M24 60h24l4 12H20l4-12z" />
  </g>
)

export default function WaxSeal() {
  return (
    <svg className="wax" viewBox="0 0 100 100" aria-hidden="true">
      <defs>
        <radialGradient id="wax-body" cx="38%" cy="32%" r="75%">
          <stop offset="0%" stopColor="#C2383A" />
          <stop offset="45%" stopColor="#9C1F24" />
          <stop offset="100%" stopColor="#5E0F14" />
        </radialGradient>
        <radialGradient id="wax-well" cx="60%" cy="65%" r="70%">
          <stop offset="0%" stopColor="#A2242A" />
          <stop offset="100%" stopColor="#7A161C" />
        </radialGradient>
        <linearGradient id="wax-gold" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#F3DE9A" />
          <stop offset="50%" stopColor="#D8B65C" />
          <stop offset="100%" stopColor="#A8873A" />
        </linearGradient>
        <radialGradient id="wax-gloss" cx="30%" cy="22%" r="35%">
          <stop offset="0%" stopColor="#fff" stopOpacity="0.35" />
          <stop offset="100%" stopColor="#fff" stopOpacity="0" />
        </radialGradient>
      </defs>

      {/* 흘러내린 밀랍 몸통 */}
      <path d={BLOB} fill="url(#wax-body)" />
      {/* 도장에 눌려 생긴 오목한 원 */}
      <circle cx="50" cy="50" r="33" fill="url(#wax-well)" />
      {/* 오목한 테두리: 위쪽 그림자 + 아래쪽 하이라이트 */}
      <circle cx="50" cy="50" r="33" fill="none" stroke="#4A0A0F" strokeWidth="2.2" strokeOpacity="0.55" transform="translate(0 -0.8)" />
      <circle cx="50" cy="50" r="33" fill="none" stroke="#E2676A" strokeWidth="1.2" strokeOpacity="0.45" transform="translate(0 0.9)" />
      {/* 안쪽 점선 장식 링 */}
      <circle cx="50" cy="50" r="28" fill="none" stroke="#5E0F14" strokeWidth="0.9" strokeDasharray="1.2 2.2" strokeOpacity="0.7" />

      {/* 금박 트로피: 눌린 그림자 + 금색 본체 */}
      <g fill="none" strokeWidth="5.5" strokeLinecap="round" strokeLinejoin="round">
        <g stroke="#3A070B" strokeOpacity="0.75" transform="translate(0.6 0.9)">{TROPHY}</g>
        <g stroke="url(#wax-gold)">{TROPHY}</g>
      </g>

      {/* 광택 */}
      <path d={BLOB} fill="url(#wax-gloss)" />
    </svg>
  )
}
