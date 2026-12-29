import { ListChecks, RotateCcw, Share2 } from 'lucide-react'
import { useEffect, useMemo, useRef, useState, type Dispatch } from 'react'
import { Button } from '../components/Button'
import { Board } from '../components/Board'
import { Polaroid } from '../components/Polaroid'
import { Leaderboard } from '../components/Leaderboard'
import { Share } from '../components/Share'
import { questions } from '../data/questions'
import { reaction } from '../data/suspects'
import { t } from '../i18n'
import { isCorrect, score, type Result } from '../lib/scoring'
import type { QuizAction, QuizState } from '../state/quiz'

function comment(r: Result) {
  if (r.wrong === 0) return t.result.commentPerfect
  if (r.correct === 0) return t.result.commentZero
  if (!r.best || !r.worst) return t.result.commentEven
  return t.result.comment(t.categories[r.best], t.categories[r.worst])
}

export function ResultScreen({ state, dispatch }: { state: QuizState; dispatch: Dispatch<QuizAction> }) {
  const heading = useRef<HTMLHeadingElement>(null)
  const [sharing, setSharing] = useState(false)
  const result = useMemo(() => score(questions, state.answers), [state.answers])
  const open = useMemo(
    () => new Set(questions.filter((q) => isCorrect(q, state.answers)).map((q) => q.id)),
    [state.answers],
  )
  const level = t.levels[result.level]

  useEffect(() => {
    heading.current?.focus({ preventScroll: true })
  }, [])

  const stats = [
    [t.result.score, `${result.correct} / ${result.total}`],
    [t.result.correct, result.correct],
    [t.result.wrong, result.wrong],
  ] as const

  return (
    <main className="overflow-x-clip">
      <div className="mx-auto grid max-w-7xl gap-12 px-5 py-10 sm:px-10 lg:grid-cols-[minmax(0,1fr)_21rem] lg:items-center lg:gap-16 lg:py-14">
        <div>
          <h1
            ref={heading}
            tabIndex={-1}
            className="text-lg leading-snug [overflow-wrap:anywhere] text-brass sm:text-2xl"
          >
            {t.result.headline(state.name, result.percent)}
          </h1>
          <h2 className="strip mt-4 -rotate-1 px-[0.35em] py-[0.25em] text-[clamp(1.6rem,8.4vw,3.9rem)] leading-[1.02] font-extrabold">
            {level.title}
          </h2>
          <p className="mt-6 max-w-[40ch] text-xl leading-snug">{level.text}</p>
          <p className="mt-3 max-w-[54ch] text-ash">{comment(result)}</p>

          <dl className="mt-9 grid grid-cols-[1fr_auto_auto] gap-x-4 sm:grid-cols-3 border-y border-line py-5">
            {stats.map(([label, value]) => (
              <div key={label} className="flex min-w-0 flex-col-reverse justify-end">
                <dt className="text-xs text-ash sm:text-sm">{label}</dt>
                <dd className="font-mono text-xl font-bold whitespace-nowrap sm:text-4xl">{value}</dd>
              </div>
            ))}
          </dl>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
            <Button onClick={() => dispatch({ type: 'show', stage: 'review' })}>
              <ListChecks size={18} aria-hidden="true" /> {t.result.review}
            </Button>
            <Button
              variant="outline"
              aria-expanded={sharing}
              aria-controls="share-panel"
              onClick={() => setSharing((v) => !v)}
            >
              <Share2 size={18} aria-hidden="true" /> {t.share.title}
            </Button>
            <Button variant="outline" onClick={() => dispatch({ type: 'restart' })}>
              <RotateCcw size={18} aria-hidden="true" /> {t.result.retry}
            </Button>
          </div>
          {sharing && <Share percent={result.percent} />}
        </div>

        <div aria-hidden="true" className="relative mx-auto w-40 rotate-2 max-lg:order-first sm:w-64 lg:w-full">
          <Polaroid index={reaction[result.level]} caption={false}>
            <span className="pin -top-1.5 left-1/2 -ml-2" />
          </Polaroid>
          <span className="absolute -bottom-4 -left-6 -rotate-12 border-4 border-bone bg-blood px-3 py-1 font-mono text-3xl font-extrabold text-bone sm:text-5xl">
            {result.percent}%
          </span>
        </div>
      </div>

      <div className="mx-auto max-w-7xl px-3 pb-16 sm:px-10">
        <Board open={open} note={t.dossier.resultNote(open.size, questions.length)} />
      </div>

      <div className="mx-auto max-w-7xl px-5 pb-16 sm:px-10">
        <Leaderboard attemptId={state.attemptId} />
      </div>
    </main>
  )
}
