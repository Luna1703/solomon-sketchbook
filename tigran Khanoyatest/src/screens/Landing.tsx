import { useState, type Dispatch } from 'react'
import lineup from '../assets/lineup.webp'
import lineupSmall from '../assets/lineup-small.webp'
import { Board } from '../components/Board'
import { Button } from '../components/Button'
import { LanguageSwitch } from '../components/LanguageSwitch'
import { questions } from '../data/questions'
import { t } from '../i18n'
import { NAME_MAX, type QuizAction, type QuizState } from '../state/quiz'

export function Landing({ state, dispatch }: { state: QuizState; dispatch: Dispatch<QuizAction> }) {
  const [name, setName] = useState(state.name)
  const inProgress = Object.keys(state.answers).length > 0

  return (
    <main className="overflow-x-clip">
      <div className="relative h-[34svh] min-h-52 lg:h-[56svh]">
        <img
          src={lineup}
          srcSet={`${lineupSmall} 800w, ${lineup} 1393w`}
          sizes="100vw"
          alt=""
          fetchPriority="high"
          className="size-full object-cover object-[55%_30%] lg:object-[50%_6%]"
        />
        <div className="absolute inset-x-0 top-0 -bottom-px bg-linear-to-t from-ink via-transparent to-ink/50" />
        <div className="absolute inset-x-5 top-3 z-10 flex items-center justify-end gap-4 sm:inset-x-10">
          <p className="mr-auto font-mono text-sm max-[27rem]:hidden">{t.caseFile.status}</p>
          <LanguageSwitch />
        </div>
        <span
          aria-hidden="true"
          className="absolute top-18 right-5 rotate-6 border-4 border-blood bg-ink/70 px-3 py-1 font-mono text-lg font-extrabold text-bone uppercase sm:right-10 lg:top-24 lg:text-3xl"
        >
          {t.caseFile.stamp}
        </span>
      </div>

      <div className="relative mx-auto -mt-16 grid max-w-7xl gap-x-16 px-5 sm:px-10 lg:-mt-28 lg:grid-cols-[auto_minmax(0,1fr)]">
        <div>
          <h1 lang="en" className="text-[clamp(2.3rem,12.6vw,6rem)] leading-none font-extrabold lg:text-[min(6.4vw,12.5svh)]">
            {t.title.map((line, i) => (
              <span
                key={line}
                className={`strip px-[0.22em] pt-[0.1em] pb-[0.16em] whitespace-nowrap ${
                  i ? 'relative -mt-[0.06em] ml-[0.35em] rotate-1' : '-rotate-1'
                }`}
              >
                {line}{' '}
              </span>
            ))}
          </h1>
          <p className="strip mt-3 -rotate-1 px-3 py-1.5 font-mono text-sm font-semibold sm:text-lg">
            {t.caseFile.name}
          </p>
        </div>

        <div className="mt-7 lg:mt-32">
          <p className="font-mono text-xl leading-snug font-bold sm:text-2xl">{t.landing.hook}</p>
          <p className="mt-3 max-w-[56ch] text-ash">{t.landing.description(questions.length)}</p>
          <form
            className="mt-5 max-w-xl"
            onSubmit={(e) => {
              e.preventDefault()
              dispatch({ type: 'start', name })
            }}
          >
            <label htmlFor="name" className="font-semibold">
              {t.landing.nameLabel}
            </label>
            <div className="mt-2 flex flex-col gap-3 sm:flex-row">
              <input
                id="name"
                name="name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder={t.landing.namePlaceholder}
                maxLength={NAME_MAX}
                autoComplete="given-name"
                aria-describedby="name-hint"
                className="min-h-12 w-full min-w-0 border border-ash bg-sheet px-4 text-lg text-bone placeholder:text-ash focus:border-brass"
              />
              <Button type="submit" className="shrink-0">
                {inProgress ? t.landing.resume(state.index + 1) : t.landing.start}
              </Button>
            </div>
            <p id="name-hint" className="mt-2 text-sm text-ash">
              {t.landing.nameHint}
            </p>
            {inProgress && (
              <Button variant="quiet" className="underline underline-offset-4" onClick={() => dispatch({ type: 'restart' })}>
                {t.landing.restart}
              </Button>
            )}
          </form>
          <p className="mt-4 font-mono text-sm">{t.landing.rules}</p>
        </div>
      </div>

      <div className="mx-auto max-w-7xl px-3 pt-16 pb-16 sm:px-10 lg:pt-20">
        <p className="mb-6 max-w-[40ch] text-lg leading-snug">{t.landing.subtitle}</p>
        <Board note={t.dossier.landingNote} />
      </div>
    </main>
  )
}
