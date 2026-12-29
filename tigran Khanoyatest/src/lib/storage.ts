/** localStorage может быть недоступен (приватный режим, запрет cookies). Тест обязан работать и без него. */
export function readJson(key: string): unknown {
  try {
    const raw = localStorage.getItem(key)
    return raw ? JSON.parse(raw) : null
  } catch {
    return null
  }
}

export function writeJson(key: string, value: unknown): void {
  try {
    localStorage.setItem(key, JSON.stringify(value))
  } catch {
    // Нет хранилища: прогресс живёт до закрытия вкладки.
  }
}
