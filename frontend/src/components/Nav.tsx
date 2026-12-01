import { Link, NavLink } from 'react-router-dom'
import { event } from '../content'
import { ROUTES } from '../routes'

export default function Nav() {
  return (
    <header className="nav">
      <div className="nav__inner">
        <Link className="nav__brand" to="/">
          {event.team} Awards 2026
        </Link>
        <nav className="nav__links" aria-label="페이지">
          {ROUTES.map((r) => (
            // NavLink 가 현재 페이지에 aria-current="page" 를 자동으로 붙입니다
            <NavLink key={r.path} className="nav__link" to={r.path} end>
              {r.label}
            </NavLink>
          ))}
        </nav>
      </div>
    </header>
  )
}
