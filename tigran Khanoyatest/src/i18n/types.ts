import type { ru } from './ru'

export type LocaleCode = 'ru' | 'en' | 'hy'

/** Текст контента. Пропущенный перевод не даст собрать проект. */
export type Localized = Record<LocaleCode, string>

/** Словарь интерфейса. Структуру задаёт ru.ts, другие языки обязаны ей соответствовать. */
export type Messages = typeof ru
