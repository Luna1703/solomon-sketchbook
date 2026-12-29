import { questions } from '../data/questions'
import { t } from '../i18n'

/** Те же плашки, что в досье. Цвет говорит только «отвечено», но не «верно». */
export function Progress({ index }: { index: number }) {
  const total = questions.length
  return (
    <div
      role="progressbar"
      aria-valuemin={1}
      aria-valuemax={total}
      aria-valuenow={index + 1}
      aria-valuetext={t.quiz.progress(index + 1, total)}
      className="flex gap-[3px] sm:gap-1.5"
    >
      {questions.map((q, i) => (
        <span
          key={q.id}
          className={`h-2 flex-1 transition-colors duration-500 ${
            i === index ? 'bg-blood' : i < index ? 'bg-bone' : 'bg-line'
          }`}
        />
      ))}
    </div>
  )
}
