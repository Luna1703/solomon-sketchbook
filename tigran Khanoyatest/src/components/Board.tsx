import { m } from 'motion/react'
import { useLayoutEffect, useRef, useState } from 'react'
import { questions, type Question } from '../data/questions'
import { suspectFor, suspects } from '../data/suspects'
import { t, tr } from '../i18n'
import { Clip, Polaroid } from './Polaroid'

/** Ширина плашек в em. Намеренно не связана с ответом: по длине слов его легко угадать. */
const BARS = [
  [4.2, 2.6],
  [2.4, 5.1],
  [3.3, 1.5, 3.8],
  [5.4, 2.2],
  [1.8, 4.6, 2.3],
]

const TILT = ['-rotate-2', 'rotate-1', '-rotate-1', 'rotate-2', '-rotate-1']

function Redacted({ position }: { position: number }) {
  return (
    <>
      <span className="sr-only">{t.dossier.closed}</span>
      {BARS[position % BARS.length]!.map((width, i) => (
        <span key={i} aria-hidden="true" className="redacted" style={{ width: `${width}em` }} />
      ))}
    </>
  )
}

function Revealed({ text, order }: { text: string; order: number }) {
  return (
    <m.span
      className="font-bold"
      style={{
        backgroundImage: 'linear-gradient(#1c1a17, #1c1a17)',
        backgroundRepeat: 'no-repeat',
        backgroundPosition: '100% 50%',
      }}
      initial={{ backgroundSize: '100% 86%' }}
      whileInView={{ backgroundSize: '0% 86%' }}
      viewport={{ once: true }}
      transition={{ delay: 0.35 + order * 0.18, duration: 0.55, ease: [0.76, 0, 0.24, 1] }}
    >
      {text}
    </m.span>
  )
}

type Point = { x: number; y: number }
/** На широкой доске нить связывает всех со вторым портретом, на узкой идёт по порядку. */
const WEB = [[0, 1], [1, 2], [1, 3], [1, 4], [3, 4]] as const
const CHAIN = [[0, 1], [1, 2], [2, 3], [3, 4]] as const

function usePins() {
  const board = useRef<HTMLDivElement>(null)
  const [pins, setPins] = useState<{ points: Point[]; wide: boolean }>({ points: [], wide: false })

  useLayoutEffect(() => {
    const el = board.current
    if (!el) return
    const measure = () => {
      const origin = el.getBoundingClientRect()
      const points = [...el.querySelectorAll('.pin')].map((pin) => {
        const r = pin.getBoundingClientRect()
        return {
          x: r.left + r.width / 2 - origin.left - el.clientLeft,
          y: r.top + r.height / 2 - origin.top - el.clientTop,
        }
      })
      setPins({ points, wide: window.matchMedia('(min-width: 80rem)').matches })
    }
    measure()
    const observer = new ResizeObserver(measure)
    observer.observe(el)
    return () => observer.disconnect()
  }, [])

  return { board, ...pins }
}

/** Доска расследования. `open` содержит id вопросов, на которые дан верный ответ; без него всё закрыто. */
export function Board({ open, note }: { open?: ReadonlySet<string>; note: string }) {
  const { board, points, wide } = usePins()
  const files: { question: Question; position: number }[][] = suspects.map(() => [])
  questions.forEach((question, position) => files[suspectFor(position, questions.length)]!.push({ question, position }))

  return (
    <section aria-labelledby="board-heading">
      <h2 id="board-heading" className="text-2xl leading-tight sm:text-4xl">
        {t.dossier.title}
      </h2>
      <p className="mt-2 text-brass">{note}</p>

      <div ref={board} className="board relative isolate mt-6 px-3 py-10 sm:px-6 lg:px-8 lg:py-12">
        <svg
          aria-hidden="true"
          // В финале улики читают, поэтому нить уходит за карточки.
          className={`pointer-events-none absolute inset-0 size-full ${wide && !open ? 'z-20' : 'z-0'}`}
        >
          {(wide ? WEB : CHAIN).map(([a, b]) => {
            const from = points[a]
            const to = points[b]
            return (
              from && to && (
                <line
                  key={`${a}-${b}`}
                  x1={from.x}
                  y1={from.y}
                  x2={to.x}
                  y2={to.y}
                  stroke="#b8262c"
                  strokeWidth="2.5"
                  style={{ filter: 'drop-shadow(1px 4px 2px rgb(0 0 0 / 0.55))' }}
                />
              )
            )
          })}
        </svg>

        <ul className="relative grid gap-x-7 gap-y-12 lg:grid-cols-2 xl:grid-cols-6">
          {files.map((facts, i) => {
            const found = facts.filter(({ question }) => open?.has(question.id)).length
            let order = 0
            return (
              <li
                key={i}
                className={`relative z-10 flex items-start ${TILT[i]} xl:col-span-2 ${i === 3 ? 'xl:col-start-2' : ''} ${
                  open ? 'flex-col sm:flex-row' : ''
                }`}
              >
                <Polaroid index={i} className="z-10 w-[42%] max-w-48 shrink-0">
                  <span className="pin -top-1.5 left-1/2 -ml-2" />
                </Polaroid>
                <div
                  className={`sheet isolate min-w-0 flex-1 px-3 pt-8 pb-3 sm:-ml-2 sm:pl-5 ${
                    open ? '-mt-4 ml-3 sm:mt-3' : '-ml-2 mt-3 pl-5'
                  }`}
                >
                  <Clip className="-top-4 right-3 rotate-6" />
                  <div className="space-y-2 font-mono text-[0.8125rem] leading-[1.45] [overflow-wrap:anywhere]">
                    {facts.map(({ question, position }) => (
                      <p key={question.id}>
                        {tr(question.fact.lead)}{' '}
                        {open?.has(question.id) ? (
                          <Revealed text={tr(question.fact.secret)} order={order++} />
                        ) : (
                          <Redacted position={position} />
                        )}
                      </p>
                    ))}
                  </div>
                  {(open || i === 0) && (
                    <p className="mt-3 text-center">
                      <span className="stamp text-xs">
                        {open ? t.dossier.clues(found, facts.length) : t.dossier.prime}
                      </span>
                    </p>
                  )}
                </div>
              </li>
            )
          })}
        </ul>
      </div>
    </section>
  )
}
