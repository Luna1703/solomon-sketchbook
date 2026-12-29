import { readJson, writeJson } from './storage'

export interface LeaderboardEntry {
  /** id попытки: одна попытка не попадает в рейтинг дважды */
  id: string
  name: string
  correct: number
  total: number
  percent: number
  /** ISO-дата прохождения */
  date: string
}

/**
 * Граница с хранилищем. Для общего рейтинга достаточно второй реализации
 * поверх HTTP: методы уже асинхронные, экраны менять не придётся.
 */
export interface LeaderboardStore {
  add(entry: LeaderboardEntry): Promise<void>
  top(limit: number): Promise<LeaderboardEntry[]>
}

const KEY = 'wkt:leaderboard:v1'
const KEEP = 50

const isEntry = (e: unknown): e is LeaderboardEntry => {
  const x = e as LeaderboardEntry | null
  return (
    typeof x === 'object' && x !== null &&
    typeof x.id === 'string' && typeof x.name === 'string' && typeof x.date === 'string' &&
    Number.isFinite(x.percent) && Number.isFinite(x.correct) && Number.isFinite(x.total)
  )
}

const load = (): LeaderboardEntry[] => {
  const raw = readJson(KEY)
  return Array.isArray(raw) ? raw.filter(isEntry) : []
}

export const rank = (entries: LeaderboardEntry[]) =>
  [...entries].sort((a, b) => b.percent - a.percent || b.date.localeCompare(a.date))

export const localLeaderboard: LeaderboardStore = {
  async add(entry) {
    const others = load().filter((e) => e.id !== entry.id)
    writeJson(KEY, rank([...others, entry]).slice(0, KEEP))
  },
  async top(limit) {
    return rank(load()).slice(0, limit)
  },
}
