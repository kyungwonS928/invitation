import { event } from '../content'

export default function Footer() {
  return <footer className="footer">주최 | {event.host}</footer>
}
