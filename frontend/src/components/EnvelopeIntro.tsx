import { useEffect, useState } from 'react'
import { event } from '../content'
import WaxSeal from './WaxSeal'
import './EnvelopeIntro.css'

const SEEN_KEY = 'awards-intro-seen'

// 단계: closed(봉투 대기) → opening(뚜껑 열림 + 초대장 올라옴) → leaving(화면 전환) → 언마운트
type Phase = 'closed' | 'opening' | 'leaving' | 'gone'

function shouldShow() {
  if (typeof window === 'undefined') return false
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return false
  return sessionStorage.getItem(SEEN_KEY) !== '1'
}

export default function EnvelopeIntro() {
  const [phase, setPhase] = useState<Phase>(() => (shouldShow() ? 'closed' : 'gone'))

  // 인트로가 떠 있는 동안 배경 스크롤 막기
  useEffect(() => {
    if (phase === 'gone') return
    const prev = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      document.body.style.overflow = prev
    }
  }, [phase])

  useEffect(() => {
    if (phase === 'opening') {
      const t = setTimeout(() => setPhase('leaving'), 2600)
      return () => clearTimeout(t)
    }
    if (phase === 'leaving') {
      sessionStorage.setItem(SEEN_KEY, '1')
      const t = setTimeout(() => setPhase('gone'), 900)
      return () => clearTimeout(t)
    }
  }, [phase])

  useEffect(() => {
    if (phase === 'gone') return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setPhase('leaving')
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [phase])

  if (phase === 'gone') return null

  const open = () => setPhase((p) => (p === 'closed' ? 'opening' : p))

  return (
    <div className={`intro intro--${phase}`} role="dialog" aria-modal="true" aria-label="초대장 봉투">
      <div className="intro__stage">
        <div className="envelope">
          <div className="envelope__back" />
          <div className="letter" aria-hidden={phase === 'closed'}>
            <div className="letter__inner">
              <div className="letter__title">
                The {event.team}
                <br />
                Awards 2026
              </div>
            </div>
          </div>
          <div className="envelope__pocket" />
          <div className="envelope__flap" />
          <button className="seal" type="button" onClick={open} aria-label="초대장 열기">
            <WaxSeal />
          </button>
        </div>
        <p className="intro__hint" aria-hidden="true">
          Tap the seal to open your invitation
        </p>
      </div>
      <button className="intro__skip" type="button" onClick={() => setPhase('leaving')}>
        Skip
      </button>
    </div>
  )
}
