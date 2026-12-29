import { ArrowLeft, Check, RotateCcw, X } from 'lucide-react'
import { useEffect, useRef, type Dispatch } from 'react'
import { Button } from '../components/Button'
import { questions } from '../data/questions'
import { t, tr } from '../i18n'
import { isCorrect } from '../lib/scoring'
import type { QuizAction, QuizState } from '../state/quiz'

export function Review({ state, dispatch }: { state: QuizState; dispatch: Dispatch<QuizAction> }) {
  const heading = useRef<HTMLHeadingElement>(null)
  useEffect(() => {
    heading.current?.focus({ preventScroll: true })
  }, [])

  const back = (
    <Button variant="quiet" onClick={() => dispatch({ type: 'show', stage: 'result' })}>
      <ArrowLeft size={18} aria-hidden="true" /> {t.review.back}
    </Button>
  )

  return (
    <main className="mx-auto max-w-4xl px-5 py-6 sm:px-10 sm:py-10">
      {back}
      <h1 ref={heading} tabIndex={-1} className="mt-4 text-[clamp(2rem,9vw,4rem)] leading-none">
        {t.review.title}
      </h1>

      <ol className="mt-10">
        {questions.map((q, i) => {
          const right = isCorrect(q, state.answers)
          const chosen = state.answers[q.id] ?? []
          return (
            <li key={q.id} className="grid gap-x-8 gap-y-4 border-t border-line py-8 sm:grid-cols-[6rem_minmax(0,1fr)]">
              <div className="flex items-center gap-4 sm:flex-col sm:items-start sm:gap-2">
                <span className="font-mono text-3xl leading-none font-bold text-ash">{i + 1}</span>
                <span
                  className={`inline-flex items-center gap-1.5 px-2 py-0.5 text-sm font-semibold ${
                    right ? 'bg-brass text-ink' : 'bg-blood text-bone'
                  }`}
                >
                  {right ? <Check size={15} aria-hidden="true" /> : <X size={15} aria-hidden="true" />}
                  {right ? t.review.right : t.review.wrong}
                </span>
              </div>
              <div className="min-w-0">
                <h2 className="text-lg leading-snug sm:text-2xl sm:leading-tight">{tr(q.text)}</h2>
                <dl className="mt-4 grid gap-3 sm:grid-cols-2">
                  <div>
                    <dt className="text-sm text-ash">{t.review.yours}</dt>
                    {chosen.map((id) => (
                      <dd
                        key={id}
                        className={q.correct.includes(id) ? '' : 'line-through decoration-blood decoration-2'}
                      >
                        {tr(q.options[id])}
                      </dd>
                    ))}
                  </div>
                  <div>
                    <dt className="text-sm text-ash">{t.review.correct}</dt>
                    {q.correct.map((id) => (
                      <dd key={id} className="text-brass">
                        {tr(q.options[id])}
                      </dd>
                    ))}
                  </div>
                </dl>
                <p className="mt-4 max-w-[62ch]">{tr(q.explanation)}</p>
              </div>
            </li>
          )
        })}
      </ol>

      <div className="flex flex-wrap items-center justify-between gap-4 border-t border-line pt-6">
        {back}
        <Button onClick={() => dispatch({ type: 'restart' })}>
          <RotateCcw size={18} aria-hidden="true" /> {t.result.retry}
        </Button>
      </div>
    </main>
  )
}
