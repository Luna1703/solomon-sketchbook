import { describe, expect, it } from 'vitest'
import { OPTION_IDS, questions, type OptionId } from '../data/questions'
import { reducer, restore, type QuizState } from '../state/quiz'
import { isCorrect, levelFor, score, type Answers } from './scoring'

/** Ключ записан отдельно от банка, чтобы ловить случайные правки. В восьмом вопросе два ответа. */
const KEY = 'b c a b a a a cd c c b a a c a a d b b c b'.split(' ').map((k) => k.split('') as OptionId[])
const N = KEY.length

const wrongFor = (ids: OptionId[]) => OPTION_IDS.filter((o) => !ids.includes(o)).slice(0, ids.length)
const withCorrect = (n: number): Answers =>
  Object.fromEntries(questions.map((q, i) => [q.id, i < n ? KEY[i]! : wrongFor(KEY[i]!)]))

const state = (patch: Partial<QuizState> = {}): QuizState => ({
  stage: 'quiz', name: '', answers: {}, index: 0, attemptId: 'x', ...patch,
})

describe('банк вопросов', () => {
  it('совпадает с ключом ответов', () => {
    expect(questions.map((q) => q.correct)).toEqual(KEY)
  })
  it('id уникальны, варианты внутри вопроса не повторяются', () => {
    expect(new Set(questions.map((q) => q.id)).size).toBe(questions.length)
    for (const q of questions) {
      for (const lang of ['ru', 'en', 'hy'] as const) {
        expect(new Set(OPTION_IDS.map((o) => q.options[o][lang])).size).toBe(4)
      }
    }
  })
  it('использует все шесть категорий', () => {
    expect(new Set(questions.map((q) => q.category)).size).toBe(6)
  })
})

describe('подсчёт', () => {
  it.each([
    [0, 'stranger'], [20, 'stranger'], [21, 'passerby'], [40, 'passerby'],
    [41, 'acquaintance'], [60, 'acquaintance'], [61, 'inner'], [80, 'inner'],
    [81, 'insider'], [95, 'insider'], [96, 'archivist'], [100, 'archivist'],
  ])('%i%%: уровень %s', (percent, level) => {
    expect(levelFor(percent)).toBe(level)
  })
  it.each(Array.from({ length: N + 1 }, (_, n) => n))('%i верных ответов', (n) => {
    const percent = Math.round((n / N) * 100)
    expect(score(questions, withCorrect(n))).toMatchObject({
      total: N, correct: n, wrong: N - n, percent, level: levelFor(percent),
    })
  })
})

describe('прохождение', () => {
  it('не пускает дальше без ответа', () => {
    expect(reducer(state(), { type: 'next' }).index).toBe(0)
  })
  it('с последнего вопроса возвращает к пропущенному, а не к результату', () => {
    const answers = withCorrect(N)
    delete answers[questions[3]!.id]
    expect(reducer(state({ answers, index: N - 1 }), { type: 'next' })).toMatchObject({ stage: 'quiz', index: 3 })
  })
  it('показывает результат, когда отвечено всё', () => {
    expect(reducer(state({ answers: withCorrect(N), index: N - 1 }), { type: 'next' }).stage).toBe('result')
  })
  it('назад сохраняет ответы, повтор их стирает и даёт новый id попытки', () => {
    const s = state({ answers: withCorrect(5), index: 5, name: 'Аня' })
    expect(reducer(s, { type: 'back' })).toMatchObject({ index: 4, answers: s.answers })
    const again = reducer(s, { type: 'restart' })
    expect(again).toMatchObject({ stage: 'landing', answers: {}, index: 0, name: 'Аня' })
    expect(again.attemptId).not.toBe(s.attemptId)
  })
})

describe('восстановление', () => {
  it('возвращает сохранённый прогресс без потерь', () => {
    const answers = Object.fromEntries(Object.entries(withCorrect(N)).slice(0, 7))
    const s = state({ answers, index: 7, name: 'Аня' })
    expect(restore(JSON.parse(JSON.stringify(s)))).toEqual(s)
  })
  it.each([null, 'x', [], { stage: 'result' }, { answers: { professions: ['z'], instrument: 'c', gone: ['a'] }, index: 99, stage: 'quiz' }])(
    'переживает мусор: %j',
    (raw) => {
      const s = restore(raw)
      expect(s.answers).toEqual({})
      expect(s.index).toBe(0)
      expect(['landing', 'quiz']).toContain(s.stage)
    },
  )
})

describe('армянские тексты', () => {
  const texts = questions.flatMap((q) => [q.text.hy, q.explanation.hy])
  it('заканчиваются вержакетом и не содержат латинских ? и !', () => {
    for (const text of texts) {
      expect(text).toMatch(/։$/)
      expect(text).not.toMatch(/[?!]/)
    }
  })
  it('в каждом вопросе стоит армянский вопросительный знак', () => {
    for (const q of questions) expect(q.text.hy).toContain('՞')
  })
  it('без кириллицы и без одиноких латинских букв внутри армянских слов', () => {
    for (const q of questions) {
      const all = [q.text, q.explanation, q.fact.lead, q.fact.secret, ...OPTION_IDS.map((o) => q.options[o])]
      for (const { hy, en } of all) {
        expect(hy).not.toMatch(/[а-яё]/i)
        expect(hy).not.toMatch(/[a-z][\u0531-\u0587]|[\u0531-\u0587][a-z]/i)
        expect(en).not.toMatch(/[а-яё\u0531-\u0587]/i)
      }
    }
  })
})

describe('вопрос с двумя ответами', () => {
  const q = questions.find((x) => x.correct.length === 2)!
  const index = questions.indexOf(q)
  const pick = (s: QuizState, option: OptionId) => reducer(s, { type: 'answer', question: q.id, option })

  it('не пускает дальше с одним ответом', () => {
    const one = pick(state({ index }), 'c')
    expect(reducer(one, { type: 'next' }).index).toBe(index)
    expect(reducer(pick(one, 'd'), { type: 'next' }).index).toBe(index + 1)
  })
  it('порядок выбора не важен, половина не засчитывается', () => {
    expect(isCorrect(q, { [q.id]: ['d', 'c'] })).toBe(true)
    expect(isCorrect(q, { [q.id]: ['c', 'a'] })).toBe(false)
    expect(isCorrect(q, { [q.id]: ['c'] })).toBe(false)
  })
  it('повторный клик снимает выбор, третий вариант вытесняет первый', () => {
    const two = pick(pick(state({ index }), 'a'), 'c')
    expect(pick(two, 'a').answers[q.id]).toEqual(['c'])
    expect(pick(two, 'd').answers[q.id]).toEqual(['c', 'd'])
  })
})
