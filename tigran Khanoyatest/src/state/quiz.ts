import { useEffect, useReducer } from 'react'
import { OPTION_IDS, questions, type OptionId } from '../data/questions'
import { firstUnanswered, isAnswered, type Answers } from '../lib/scoring'
import { readJson, writeJson } from '../lib/storage'

export type Stage = 'landing' | 'quiz' | 'result' | 'review'

export interface QuizState {
  stage: Stage
  name: string
  answers: Answers
  index: number
  attemptId: string
}

export type QuizAction =
  | { type: 'start'; name: string }
  | { type: 'restart' }
  | { type: 'answer'; question: string; option: OptionId }
  | { type: 'next' }
  | { type: 'back' }
  | { type: 'show'; stage: 'result' | 'review' }

export const NAME_MAX = 24
const KEY = 'wkt:progress:v2'

const newId = () => `${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 10)}`

const fresh = (name = ''): QuizState => ({
  stage: 'landing',
  name,
  answers: {},
  index: 0,
  attemptId: newId(),
})

export function reducer(state: QuizState, action: QuizAction): QuizState {
  switch (action.type) {
    case 'start':
      return { ...state, stage: 'quiz', name: action.name.trim().slice(0, NAME_MAX) }
    case 'restart':
      return fresh(state.name)
    case 'answer': {
      const limit = questions.find((q) => q.id === action.question)?.correct.length ?? 1
      const chosen = state.answers[action.question] ?? []
      const next =
        limit > 1 && chosen.includes(action.option)
          ? chosen.filter((id) => id !== action.option)
          : // Лишний выбор вытесняет самый ранний, снимать галочку вручную не нужно.
            [...chosen, action.option].slice(-limit)
      return { ...state, answers: { ...state.answers, [action.question]: next } }
    }
    case 'next': {
      const current = questions[state.index]
      if (!current || !isAnswered(current, state.answers)) return state
      if (state.index < questions.length - 1) return { ...state, index: state.index + 1 }
      // Последний вопрос: результат только при полном наборе ответов.
      const gap = firstUnanswered(questions, state.answers)
      return gap === -1 ? { ...state, stage: 'result' } : { ...state, index: gap }
    }
    case 'back':
      return state.index > 0 ? { ...state, index: state.index - 1 } : { ...state, stage: 'landing' }
    case 'show':
      return { ...state, stage: action.stage }
  }
}

/** Сохранённое состояние могло устареть после правки банка вопросов, поэтому проверяется целиком. */
export function restore(raw: unknown): QuizState {
  if (typeof raw !== 'object' || raw === null) return fresh()
  const saved = raw as Partial<Record<keyof QuizState, unknown>>
  const name = typeof saved.name === 'string' ? saved.name.slice(0, NAME_MAX) : ''
  const source = (typeof saved.answers === 'object' && saved.answers !== null ? saved.answers : {}) as Record<string, unknown>

  const answers: Answers = {}
  for (const q of questions) {
    const stored = source[q.id]
    if (!Array.isArray(stored)) continue
    const chosen = OPTION_IDS.filter((id) => stored.includes(id)).slice(0, q.correct.length)
    if (chosen.length) answers[q.id] = chosen
  }
  const gap = firstUnanswered(questions, answers)
  const furthest = gap === -1 ? questions.length - 1 : gap
  const index = Number.isInteger(saved.index) ? Math.min(Math.max(saved.index as number, 0), furthest) : furthest

  let stage: Stage = 'landing'
  if (saved.stage === 'quiz') stage = 'quiz'
  if (saved.stage === 'result' || saved.stage === 'review') stage = gap === -1 ? saved.stage : 'quiz'

  return {
    stage,
    name,
    answers,
    index,
    attemptId: typeof saved.attemptId === 'string' ? saved.attemptId : newId(),
  }
}

export function useQuiz() {
  const [state, dispatch] = useReducer(reducer, null, () => restore(readJson(KEY)))
  useEffect(() => {
    writeJson(KEY, state)
  }, [state])
  return [state, dispatch] as const
}
