import { LOCALES, locale, setLocale, t } from '../i18n'

export function LanguageSwitch() {
  return (
    <div role="group" aria-label={t.language} className="flex">
      {LOCALES.map(({ code, short, name }) => (
        <button
          key={code}
          type="button"
          lang={code}
          aria-label={name}
          aria-pressed={code === locale}
          onClick={() => setLocale(code)}
          className={`min-h-11 min-w-11 px-2 font-mono text-sm font-bold transition-colors ${
            code === locale ? 'bg-paper text-type' : 'bg-ink/75 text-bone hover:bg-sheet'
          }`}
        >
          {short}
        </button>
      ))}
    </div>
  )
}
