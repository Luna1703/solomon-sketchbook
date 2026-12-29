import { locale } from '../i18n'

/** Ссылка открывает тест на том же языке. */
export const pageUrl = () =>
  window.location.origin + window.location.pathname + (locale === 'ru' ? '' : `?lang=${locale}`)

export const telegramUrl = (text: string, url: string) =>
  `https://t.me/share/url?url=${encodeURIComponent(url)}&text=${encodeURIComponent(text)}`

export const whatsappUrl = (text: string, url: string) =>
  `https://wa.me/?text=${encodeURIComponent(`${text}\n${url}`)}`

export async function copy(text: string): Promise<boolean> {
  try {
    await navigator.clipboard.writeText(text)
    return true
  } catch {
    // Clipboard API нет вне https и в части встроенных браузеров мессенджеров.
    const area = document.createElement('textarea')
    area.value = text
    area.style.cssText = 'position:fixed;top:0;opacity:0'
    const focused = document.activeElement as HTMLElement | null
    document.body.append(area)
    area.select()
    let ok = false
    try {
      ok = document.execCommand('copy')
    } catch {
      ok = false
    }
    area.remove()
    focused?.focus()
    return ok
  }
}
