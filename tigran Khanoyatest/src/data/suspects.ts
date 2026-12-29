import type { LevelId } from '../lib/scoring'
import s1 from '../assets/suspect-1.webp'
import s2 from '../assets/suspect-2.webp'
import s3 from '../assets/suspect-3.webp'
import s4 from '../assets/suspect-4.webp'
import s5 from '../assets/suspect-5.webp'

/** Портреты на доске. Вопросы делятся между ними поровну, по порядку банка. */
export const suspects: readonly string[] = [s1, s2, s3, s4, s5]

export const suspectFor = (index: number, total: number) =>
  Math.min(suspects.length - 1, Math.floor((index * suspects.length) / total))

/** Портрет в финале (номер с нуля): хороший результат от 61%, ниже недовольный Тигран в шапке. */
const PLEASED = 0
const UNIMPRESSED = 3

export const reaction: Record<LevelId, number> = {
  stranger: UNIMPRESSED,
  passerby: UNIMPRESSED,
  acquaintance: UNIMPRESSED,
  inner: PLEASED,
  insider: PLEASED,
  archivist: PLEASED,
}
