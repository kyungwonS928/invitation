import { Fragment } from 'react'
import { Link } from 'react-router-dom'
import type { Event } from '../content'
import Lines from './Lines'
import TrophyIcon from './TrophyIcon'

export default function Hero({ event }: { event: Event }) {
  const meta = [event.dateLabel, event.timeLabel, event.venue]
  return (
    <section className="hero">
      <TrophyIcon width={64} height={78} strokeWidth={2} color="var(--gold)" />
      <div className="eyebrow eyebrow--italic">You are cordially invited to</div>
      <h1 className="hero__title">
        The {event.team}
        <br />
        Awards 2026
      </h1>
      <p className="hero__message">
        <Lines text={event.heroMessage} />
      </p>
      <div className="hero__meta">
        {meta.map((m, i) => (
          <Fragment key={i}>
            {i > 0 && <span className="hero__dot" aria-hidden="true" />}
            <span>{m}</span>
          </Fragment>
        ))}
      </div>
      <div className="hero__actions">
        <a className="btn btn--gold" href="#schedule">
          상세 일정 보기
        </a>
        <Link className="btn btn--outline" to="/review">
          우리의 1년 돌아보기
        </Link>
      </div>
    </section>
  )
}
