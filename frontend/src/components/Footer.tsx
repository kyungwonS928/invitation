import { event } from '../content'

export default function Footer() {
  return (
    <footer className="footer">
      {event.footerDate} · {event.venue} · 문의 {event.contact}
    </footer>
  )
}
