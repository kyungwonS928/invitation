import { Link } from 'react-router-dom'
import HistoryTimeline from '../components/HistoryTimeline'
import Stats from '../components/Stats'
import { history, stats } from '../content'

export default function ReviewPage() {
  return (
    <>
      <section className="review-hero">
        <div className="eyebrow eyebrow--italic">Looking Back</div>
        <h1>
          2025년부터,
          <br />
          2026년까지.
        </h1>
      </section>

      <section className="section section--alt section--bordered" aria-labelledby="numbers-title">
        <div className="container container--wide-gap">
          <div className="section-head">
            <div className="eyebrow">BY THE NUMBERS</div>
            <h2 className="h2" id="numbers-title">
              숫자로 본 우리의 2년
            </h2>
          </div>
          <Stats stats={stats} />
          {history.length > 0 && <HistoryTimeline items={history} />}
        </div>
      </section>

      <section className="closing">
        <div className="eyebrow eyebrow--italic">See you on Dec 9</div>
        <h2>
          이 모든 순간의 주인공들,
          <br />
          시상식에서 만나요.
        </h2>
        <Link className="btn btn--gold" to="/">
          초대장 · 일정 보기
        </Link>
      </section>
    </>
  )
}
