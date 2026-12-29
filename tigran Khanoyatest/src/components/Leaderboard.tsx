import { useEffect, useState } from 'react'
import { locale, t } from '../i18n'
import { localLeaderboard, type LeaderboardEntry } from '../lib/leaderboard'

const formatDate = (iso: string) => {
  const date = new Date(iso)
  return Number.isNaN(date.getTime())
    ? ''
    : date.toLocaleDateString(locale, { day: 'numeric', month: 'short', year: 'numeric' })
}

export function Leaderboard({ attemptId }: { attemptId: string }) {
  const [entries, setEntries] = useState<LeaderboardEntry[]>([])

  useEffect(() => {
    let alive = true
    void localLeaderboard.top(10).then((list) => {
      if (alive) setEntries(list)
    })
    return () => {
      alive = false
    }
  }, [attemptId])

  if (!entries.length) return null

  return (
    <section aria-labelledby="board-title">
      <h2 id="board-title" className="text-2xl leading-tight sm:text-3xl">
        {t.leaderboard.title}
      </h2>
      <p className="mt-2 max-w-prose text-sm text-ash">{t.leaderboard.note}</p>
      <table className="mt-5 w-full table-fixed text-left">
        <thead className="sr-only">
          <tr>
            <th scope="col">{t.leaderboard.name}</th>
            <th scope="col">{t.leaderboard.date}</th>
            <th scope="col">{t.leaderboard.score}</th>
          </tr>
        </thead>
        <tbody>
          {entries.map((e) => (
            <tr key={e.id} className="border-t border-line align-baseline">
              <td className="py-3 pr-3">
                {e.name || t.leaderboard.anonymous}
                {e.id === attemptId && <span className="block text-sm text-brass">{t.leaderboard.you}</span>}
              </td>
              <td className="w-28 py-3 text-sm text-ash sm:w-40">{formatDate(e.date)}</td>
              <td className="w-16 py-3 text-right font-mono text-lg font-bold">{e.percent}%</td>
            </tr>
          ))}
        </tbody>
      </table>
    </section>
  )
}
