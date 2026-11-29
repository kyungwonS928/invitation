import { useCallback, useEffect, useRef, useState } from 'react'
import type { Nominee } from '../content'

const AUTOPLAY_MS = 3000 // 자동 넘김 간격
const RESUME_AFTER_MS = 5000 // 사용자가 직접 움직인 뒤 자동 넘김을 쉬는 시간

const prefersReducedMotion = () =>
  typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches

function Arrow({ dir, onClick }: { dir: -1 | 1; onClick: () => void }) {
  return (
    <button
      className="carousel__arrow"
      type="button"
      aria-label={dir < 0 ? '이전 후보' : '다음 후보'}
      onClick={onClick}
    >
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
        <path d={dir < 0 ? 'M15 5l-7 7 7 7' : 'M9 5l7 7-7 7'} />
      </svg>
    </button>
  )
}

/** 캐릭터 이미지가 없을 때 보이는 실루엣 */
function Silhouette() {
  return (
    <svg className="nominee__silhouette" viewBox="0 0 80 96" fill="currentColor" aria-hidden="true">
      <circle cx="40" cy="30" r="18" />
      <path d="M8 96c0-22 14-38 32-38s32 16 32 38z" />
    </svg>
  )
}

function NomineeCard({ n, i, clone }: { n: Nominee; i: number; clone?: boolean }) {
  return (
    <article className="nominee" aria-hidden={clone || undefined} inert={clone || undefined}>
      <div className="nominee__photo">
        {n.image ? <img src={import.meta.env.BASE_URL + n.image} alt={clone ? '' : `${n.name} 캐릭터`} loading="lazy" /> : <Silhouette />}
        <div className="nominee__no">{String(i + 1).padStart(2, '0')}</div>
      </div>
      <div className="nominee__body">
        <div className="nominee__name">{n.name}</div>
        <div className="nominee__tag">NOMINEE · 12.09</div>
      </div>
    </article>
  )
}

/**
 * 무한 루프 캐러셀.
 * 카드 목록을 두 번 그려두고, 두 번째 묶음으로 넘어가면 같은 위치의 첫 번째 묶음으로
 * 순간 이동시켜 끝없이 이어지는 것처럼 보이게 합니다.
 */
export default function NomineesCarousel({ nominees }: { nominees: Nominee[] }) {
  const trackRef = useRef<HTMLDivElement>(null)
  const [playing, setPlaying] = useState(() => !prefersReducedMotion())
  const hovering = useRef(false)
  const lastInteraction = useRef(0)

  // 카드 한 칸(카드 폭 + 간격)과 한 묶음 전체 폭
  const measure = useCallback(() => {
    const el = trackRef.current
    const cards = el?.querySelectorAll<HTMLElement>('.nominee')
    if (!el || !cards || cards.length < nominees.length + 1) return null
    const step = cards[1].offsetLeft - cards[0].offsetLeft
    const setWidth = cards[nominees.length].offsetLeft - cards[0].offsetLeft
    return { el, step, setWidth }
  }, [nominees.length])

  // 스냅 없이 즉시 위치를 옮김 (루프 이음매)
  const jump = (el: HTMLElement, left: number) => {
    el.style.scrollSnapType = 'none'
    el.scrollLeft = left
    void el.offsetWidth
    el.style.scrollSnapType = ''
  }

  const scroll = (dir: -1 | 1) => {
    const m = measure()
    if (!m) return
    const { el, step, setWidth } = m
    if (dir < 0 && el.scrollLeft < step / 2) jump(el, el.scrollLeft + setWidth)
    el.scrollBy({ left: step * dir, behavior: 'smooth' })
  }

  // 스크롤이 멈추면, 두 번째 묶음에 있을 때 첫 번째 묶음의 같은 자리로 되돌림
  useEffect(() => {
    const el = trackRef.current
    if (!el) return
    let t: number | undefined
    const onScroll = () => {
      window.clearTimeout(t)
      t = window.setTimeout(() => {
        const m = measure()
        if (m && m.el.scrollLeft >= m.setWidth - 2) jump(m.el, m.el.scrollLeft - m.setWidth)
      }, 150)
    }
    el.addEventListener('scroll', onScroll, { passive: true })
    return () => {
      el.removeEventListener('scroll', onScroll)
      window.clearTimeout(t)
    }
  }, [measure])

  const markInteraction = () => {
    lastInteraction.current = Date.now()
  }

  useEffect(() => {
    if (!playing) return
    const id = window.setInterval(() => {
      if (hovering.current || document.hidden) return
      if (Date.now() - lastInteraction.current < RESUME_AFTER_MS) return
      // 키보드로 카드 목록에 포커스가 있으면 멈춤
      if (trackRef.current?.contains(document.activeElement)) return
      scroll(1)
    }, AUTOPLAY_MS)
    return () => window.clearInterval(id)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [playing])

  return (
    <div className="carousel">
      <div className="carousel__bar">
        <div className="carousel__count">{nominees.length} Nominees</div>
        <div className="carousel__arrows">
          <button
            className="carousel__arrow"
            type="button"
            aria-label={playing ? '자동 넘김 멈춤' : '자동 넘김 시작'}
            aria-pressed={!playing}
            onClick={() => setPlaying((p) => !p)}
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
              {playing ? <path d="M7 5h3.5v14H7zM13.5 5H17v14h-3.5z" /> : <path d="M8 5l11 7-11 7z" />}
            </svg>
          </button>
          <Arrow
            dir={-1}
            onClick={() => {
              markInteraction()
              scroll(-1)
            }}
          />
          <Arrow
            dir={1}
            onClick={() => {
              markInteraction()
              scroll(1)
            }}
          />
        </div>
      </div>
      <div
        className="carousel__track"
        ref={trackRef}
        tabIndex={0}
        aria-label="수상 후보 목록"
        onMouseEnter={() => (hovering.current = true)}
        onMouseLeave={() => (hovering.current = false)}
        onPointerDown={markInteraction}
        onTouchStart={markInteraction}
        onWheel={markInteraction}
      >
        {nominees.map((n, i) => (
          <NomineeCard key={i} n={n} i={i} />
        ))}
        {nominees.map((n, i) => (
          <NomineeCard key={`clone-${i}`} n={n} i={i} clone />
        ))}
      </div>
    </div>
  )
}
