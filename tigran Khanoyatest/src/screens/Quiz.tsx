import { ArrowLeft } from 'lucide-react'
import { m } from 'motion/react'
import { useEffect, useRef, type Dispatch } from 'react'
import { Button } from '../components/Button'
import { Clip, Polaroid } from '../components/Polaroid'
import { Progress } from '../components/Progress'
import { OPTION_IDS, questions } from '../data/questions'
import { suspectFor } from '../data/suspects'
import { t, tr } from '../i18n'
import { isAnswered } from '../lib/scoring'
import type { QuizAction, QuizState } from '../state/quiz'

const pad = (n: number) => String(n).padStart(2, '0')

export function Quiz({
  state,
  dispatch,
  onNext,
}: {
  state: QuizState
  dispatch: Dispatch<QuizAction>
  onNext: () => void
}) {
  const heading = useRef<HTMLHeadingElement>(null)
  const { index } = state
  const question = questions[index]!
  const picked = state.answers[question.id] ?? []
  const ready = isAnswered(question, state.answers)
  const multiple = question.correct.length > 1
  const last = index === questions.length - 1
  const suspect = suspectFor(index, questions.length)

  useEffect(() => {
    heading.current?.focus({ preventScroll: true })
  }, [index])

  return (
    <main className="mx-auto flex min-h-[calc(100dvh-4.25rem)] w-full max-w-6xl flex-col overflow-x-clip px-4 pt-5 pb-6 sm:px-10 sm:pt-8 sm:pb-10">
      <Progress index={index} />
      <div className="mt-4 flex items-baseline justify-between gap-4">
        <p className="font-mono text-xl font-bold whitespace-nowrap" aria-hidden="true">
          {pad(index + 1)} <span className="text-ash">/ {pad(questions.length)}</span>
        </p>
        <p className="text-right text-sm text-ash">
          {t.categories[question.category]}, {t.difficulty[question.difficulty]}
        </p>
      </div>

      <form
        className="flex flex-1 flex-col"
        onSubmit={(e) => {
          e.preventDefault()
          onNext()
        }}
      >
        <div className="grid flex-1 content-center gap-10 py-8 lg:grid-cols-[17rem_minmax(0,1fr)] lg:items-center">
          <div aria-hidden="true" className="hidden lg:block">
            <m.div
              key={suspect}
              initial={{ opacity: 0, rotate: -9, y: -30 }}
              animate={{ opacity: 1, rotate: -3, y: 0 }}
              transition={{ duration: 0.45, ease: 'easeOut' }}
            >
              <Polaroid index={suspect}>
                <span className="pin -top-1.5 left-1/2 -ml-2" />
              </Polaroid>
            </m.div>
          </div>

          {/* Новый вопрос ложится на стол как следующий лист дела. */}
          <m.div
            key={question.id}
            className="sheet isolate px-4 pt-6 pb-4 sm:px-8 sm:pt-9 sm:pb-7"
            initial={{ opacity: 0, x: 60, rotate: 2.5 }}
            animate={{ opacity: 1, x: 0, rotate: 0 }}
            transition={{ duration: 0.4, ease: [0.2, 0.8, 0.2, 1] }}
          >
            <Clip className="-top-4 left-5 sm:left-8" />
            <div aria-hidden="true" className="float-right -mt-10 -mr-1 mb-2 ml-3 w-[4.6rem] rotate-3 sm:w-28 lg:hidden">
              <Polaroid index={suspect} caption={false} />
            </div>
            <h1
              ref={heading}
              id="question"
              tabIndex={-1}
              className="text-[clamp(1.15rem,5.6vw,2.1rem)] leading-[1.2] text-pretty"
            >
              {tr(question.text)}
            </h1>

            {multiple && (
              <p id="multiple" className="pt-4">
                <span className="stamp text-sm sm:text-base">{t.quiz.multiple(question.correct.length)}</span>
              </p>
            )}

            <div
              role={multiple ? 'group' : 'radiogroup'}
              aria-labelledby="question"
              aria-describedby={multiple ? 'multiple' : undefined}
              className="clear-both pt-5"
            >
              {OPTION_IDS.map((id) => (
                <label
                  key={id}
                  className="group relative flex min-h-14 items-center gap-3 border-t border-type/25 py-2 pr-2 transition-colors hover:bg-type/5 has-checked:bg-type/10 has-focus-visible:outline-2 sm:gap-4"
                >
                  <input
                    type={multiple ? 'checkbox' : 'radio'}
                    name={question.id}
                    value={id}
                    checked={picked.includes(id)}
                    onChange={() => dispatch({ type: 'answer', question: question.id, option: id })}
                    className="absolute inset-0 cursor-pointer opacity-0"
                  />
                  <span
                    aria-hidden="true"
                    className="grid size-9 shrink-0 place-items-center font-mono text-lg font-bold text-faded uppercase transition-colors group-has-checked:bg-blood group-has-checked:text-bone"
                  >
                    {id}
                  </span>
                  <span className="min-w-0 leading-snug font-medium sm:text-lg">{tr(question.options[id])}</span>
                </label>
              ))}
            </div>
          </m.div>
        </div>

        <div className="flex items-center justify-between gap-4">
          <Button variant="quiet" onClick={() => dispatch({ type: 'back' })}>
            <ArrowLeft size={18} aria-hidden="true" /> {t.quiz.back}
          </Button>
          <Button type="submit" disabled={!ready} title={ready ? undefined : t.quiz.pick(question.correct.length)}>
            {last ? t.quiz.finish : t.quiz.next}
          </Button>
        </div>
      </form>
    </main>
  )
}
