import { LazyMotion, MotionConfig, domAnimation } from 'motion/react'
import { useEffect, useLayoutEffect } from 'react'
import { LanguageSwitch } from './components/LanguageSwitch'
import { Shutters } from './components/Shutters'
import { questions } from './data/questions'
import { useLocale } from './i18n'
import { localLeaderboard } from './lib/leaderboard'
import { score } from './lib/scoring'
import { Landing } from './screens/Landing'
import { Quiz } from './screens/Quiz'
import { ResultScreen } from './screens/Result'
import { Review } from './screens/Review'
import { reducer, useQuiz } from './state/quiz'

export function App() {
  const [state, dispatch] = useQuiz()
  const locale = useLocale()

  useEffect(() => {
    document.documentElement.lang = locale
  }, [locale])
  // Фигурные скобки обязательны: в новых Chrome scrollTo возвращает Promise,
  // и React принял бы его за функцию очистки.
  useLayoutEffect(() => {
    window.scrollTo(0, 0)
  }, [state.stage, state.index])

  const next = () => {
    // Запись в рейтинг делается по действию, а не в эффекте: обновление страницы её не повторит.
    if (reducer(state, { type: 'next' }).stage === 'result') {
      const { correct, total, percent } = score(questions, state.answers)
      void localLeaderboard.add({
        id: state.attemptId,
        name: state.name,
        correct,
        total,
        percent,
        date: new Date().toISOString(),
      })
    }
    dispatch({ type: 'next' })
  }

  return (
    <MotionConfig reducedMotion="user">
      <LazyMotion features={domAnimation} strict>
        <Shutters key={state.stage} />
        {state.stage === 'landing' && <Landing state={state} dispatch={dispatch} />}
        {state.stage === 'quiz' && <Quiz state={state} dispatch={dispatch} onNext={next} />}
        {state.stage === 'result' && <ResultScreen state={state} dispatch={dispatch} />}
        {state.stage === 'review' && <Review state={state} dispatch={dispatch} />}
        {state.stage !== 'landing' && (
          <footer className="flex justify-center pb-6">
            <LanguageSwitch />
          </footer>
        )}
      </LazyMotion>
    </MotionConfig>
  )
}
