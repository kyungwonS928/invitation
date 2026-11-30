import { event } from '../content'

export default function Footer() {
  return (
    <footer className="footer">
      <span className="footer__line">
        {event.footerDate} · {event.venue}
      </span>
      <span className="footer__line">주최 | {event.hosts.join(' ')}</span>
    </footer>
  )
}
