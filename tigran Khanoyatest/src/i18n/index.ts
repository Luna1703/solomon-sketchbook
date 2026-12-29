import { useSyncExternalStore } from 'react'
import { readJson, writeJson } from '../lib/storage'
import { en } from './en'
import { hy } from './hy'
import { ru } from './ru'
import type { LocaleCode, Localized, Messages } from './types'

/** Новый язык: добавить код в types.ts, словарь по образцу ru.ts и переводы в data/questions.ts. */
const dictionaries: Record<LocaleCode, Messages> = { ru, en, hy }

export const LOCALES: readonly { code: LocaleCode; short: string; name: string }[] = [
  { code: 'ru', short: 'RU', name: 'Русский' },
  { code: 'en', short: 'EN', name: 'English' },
  { code: 'hy', short: 'ՀԱՅ', name: 'Հայերեն' },
]

const KEY = 'wkt:locale:v1'
const known = (code: unknown) => LOCALES.find((l) => l.code === code)?.code

/** Ссылка важнее прошлого выбора: друг должен увидеть тот язык, на котором ему прислали тест. */
const detect = (): LocaleCode =>
  known(new URLSearchParams(window.location.search).get('lang')) ?? known(readJson(KEY)) ?? 'ru'

/**
 * Живые привязки: после setLocale компоненты читают новые значения при следующей отрисовке,
 * а запускает её useLocale в корне приложения.
 */
export let locale = detect()
export let t: Messages = dictionaries[locale]
export const tr = (text: Localized): string => text[locale]

const listeners = new Set<() => void>()

export function setLocale(next: LocaleCode) {
  locale = next
  t = dictionaries[next]
  writeJson(KEY, next)
  const url = new URL(window.location.href)
  if (next === 'ru') url.searchParams.delete('lang')
  else url.searchParams.set('lang', next)
  window.history.replaceState(null, '', url)
  listeners.forEach((notify) => notify())
}

const subscribe = (notify: () => void) => {
  listeners.add(notify)
  return () => listeners.delete(notify)
}

export const useLocale = () => useSyncExternalStore(subscribe, () => locale)
