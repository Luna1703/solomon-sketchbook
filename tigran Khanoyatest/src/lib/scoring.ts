import type { Category, OptionId, Question } from '../data/questions'

/** id вопроса → выбранные варианты */
export type Answers = Record<string, readonly OptionId[]>

/** Верхняя граница уровня в процентах, включительно. */
export const LEVELS = [
  { id: 'stranger', max: 20 },
  { id: 'passerby', max: 40 },
  { id: 'acquaintance', max: 60 },
  { id: 'inner', max: 80 },
  { id: 'insider', max: 95 },
  { id: 'archivist', max: 100 },
] as const

export type LevelId = (typeof LEVELS)[number]['id']

export interface Result {
  total: number
  correct: number
  wrong: number
  percent: number
  level: LevelId
  /** null, если по темам нет разницы */
  best: Category | null
  worst: Category | null
}

/** Выбрано столько вариантов, сколько требует вопрос. */
export const isAnswered = (q: Question, answers: Answers) => answers[q.id]?.length === q.correct.length

export const isCorrect = (q: Question, answers: Answers) =>
  isAnswered(q, answers) && q.correct.every((id) => answers[q.id]!.includes(id))

export const levelFor = (percent: number): LevelId =>
  (LEVELS.find((l) => percent <= l.max) ?? LEVELS[LEVELS.length - 1]!).id

export const firstUnanswered = (questions: readonly Question[], answers: Answers) =>
  questions.findIndex((q) => !isAnswered(q, answers))

export function score(questions: readonly Question[], answers: Answers): Result {
  const total = questions.length
  const correct = questions.filter((q) => isCorrect(q, answers)).length
  const percent = total ? Math.round((correct / total) * 100) : 0

  const byCategory = new Map<Category, { right: number; all: number }>()
  for (const q of questions) {
    const c = byCategory.get(q.category) ?? { right: 0, all: 0 }
    c.all += 1
    if (isCorrect(q, answers)) c.right += 1
    byCategory.set(q.category, c)
  }
  const ranked = [...byCategory]
    .map(([category, c]) => ({ category, share: c.right / c.all }))
    .sort((a, b) => b.share - a.share)
  const top = ranked[0]
  const bottom = ranked[ranked.length - 1]
  const differs = top && bottom && top.share > bottom.share

  return {
    total,
    correct,
    wrong: total - correct,
    percent,
    level: levelFor(percent),
    best: differs ? top.category : null,
    worst: differs ? bottom.category : null,
  }
}
