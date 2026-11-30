import type { HistoryItem } from '../content'

export default function HistoryTimeline({ items }: { items: HistoryItem[] }) {
  return (
    <ol className="history">
      {items.map((h) => (
        <li key={`${h.date}-${h.title}`} className="history__row">
          <div className="history__date">{h.date}</div>
          <div>
            <div className="history__title">{h.title}</div>
            {h.description && <div className="history__desc">{h.description}</div>}
          </div>
        </li>
      ))}
    </ol>
  )
}
