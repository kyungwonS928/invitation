import DotTimeline from '../components/DotTimeline'
import Hero from '../components/Hero'
import NomineesCarousel from '../components/NomineesCarousel'
import { event, nominees, schedule } from '../content'

export default function HomePage() {
  return (
    <>
      <Hero event={event} />

      <section className="section section--alt" aria-labelledby="nominees-title">
        <div className="container">
          <div className="section-head">
            <div className="eyebrow">NOMINEES</div>
            <h2 className="h2" id="nominees-title">
              올해의 수상 후보
            </h2>
          </div>
          <NomineesCarousel nominees={nominees} />
        </div>
      </section>

      <section className="section" id="schedule" aria-labelledby="schedule-title">
        <div className="container container--narrow">
          <div className="section-head">
            <div className="eyebrow">THE PROGRAM</div>
            <h2 className="h2" id="schedule-title">
              상세 일정
            </h2>
            <p className="lead">
              {event.dateLabel} {event.timeLabel} · {event.venue}
            </p>
          </div>
          <DotTimeline items={schedule} />
        </div>
      </section>
    </>
  )
}
