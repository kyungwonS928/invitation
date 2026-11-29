import type { ScheduleItem } from '../content'

export default function DotTimeline({ items }: { items: ScheduleItem[] }) {
  return (
    <ol className="dots">
      {items.map((it) => (
        <li key={it.title} className={it.isMain ? 'dots__item dots__item--main' : 'dots__item'}>
          <span className="dots__title">{it.title}</span>
        </li>
      ))}
    </ol>
  )
}
