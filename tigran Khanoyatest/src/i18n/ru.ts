import type { Category } from '../data/questions'
import type { LevelId } from '../lib/scoring'

const plural = (n: number, one: string, few: string, many: string) => {
  const form = new Intl.PluralRules('ru').select(n)
  return `${n} ${form === 'one' ? one : form === 'few' ? few : many}`
}

const categories: Record<Category, string> = {
  personality: 'Личность и характер',
  interests: 'Интересы и увлечения',
  culture: 'Музыка, кино и искусство',
  views: 'Взгляды и философия',
  dreams: 'Мечты и амбиции',
  facts: 'Неожиданные факты',
}

const levels: Record<LevelId, { title: string; text: string }> = {
  stranger: {
    title: 'Незнакомец',
    text: 'Кажется, мы только что познакомились. И то не факт.',
  },
  passerby: {
    title: 'Случайный знакомый',
    text: 'Ты знаешь некоторые факты, но Тигран для тебя пока загадка.',
  },
  acquaintance: {
    title: 'Неплохой знакомый',
    text: 'Ты явно обращал внимание на то, что происходит в его жизни.',
  },
  inner: {
    title: 'Близкий круг',
    text: 'Ты знаешь больше, чем большинство людей.',
  },
  insider: {
    title: 'Практически свой человек',
    text: 'Ты явно провёл немало времени в разговорах с Тиграном.',
  },
  archivist: {
    title: 'Архивариус Тиграна',
    text: 'У тебя, кажется, есть доступ к его личному архиву.',
  },
}

export const ru = {
  title: ['WHO KNOWS', 'TIGRAN?'],
  language: 'Язык',
  categories,
  levels,
  difficulty: { easy: 'лёгкий вопрос', medium: 'средний вопрос', hard: 'сложный вопрос' },
  landing: {
    hook: 'Все думают, что хорошо меня знают. Проверим?',
    subtitle: 'Ты действительно меня знаешь или просто иногда читаешь мои сообщения?',
    description: (n: number) =>
      `${plural(n, 'вопрос', 'вопроса', 'вопросов')}. Несколько неожиданных фактов. И один результат, который покажет, насколько хорошо ты действительно знаешь Тиграна.`,
    nameLabel: 'Как тебя зовут?',
    namePlaceholder: 'Напиши, кто ты, воин',
    nameHint: 'Можно не отвечать, но тогда в рейтинге будет «Без имени».',
    start: 'НАЧАТЬ ТЕСТ',
    resume: (n: number) => `ПРОДОЛЖИТЬ С ВОПРОСА ${n}`,
    restart: 'Начать сначала',
    rules: 'Без Google. Без подсказок. Только твоя память.',
  },
  caseFile: {
    status: 'Статус: засекречено',
    name: 'Дело №001: кто такой Тигран?',
    stamp: 'Засекречено',
  },
  dossier: {
    title: 'Что известно о Тигране',
    closed: 'закрыто',
    suspect: (n: number) => `Подозреваемый №${n}`,
    prime: 'Главный подозреваемый?',
    landingNote: 'Каждый верный ответ откроет одну улику.',
    clues: (open: number, total: number) =>
      open === total ? 'Связь установлена' : open === 0 ? 'Нет улик' : `Улик: ${open} из ${total}`,
    resultNote: (open: number, total: number) =>
      open === total ? 'Дело раскрыто полностью.' : `Открыто улик: ${open} из ${total}. Остальное ждёт в разборе.`,
  },
  quiz: {
    progress: (current: number, total: number) => `Вопрос ${current} из ${total}`,
    back: 'Назад',
    next: 'Далее',
    finish: 'Узнать результат',
    pick: (n: number) => (n === 1 ? 'Выбери один ответ' : `Выбери ответов: ${n}`),
    multiple: (n: number) => (n === 2 ? 'Два ответа' : `Ответов: ${n}`),
  },
  result: {
    headline: (name: string, percent: number) =>
      name ? `${name}, ты знаешь Тиграна на ${percent}%` : `Ты знаешь Тиграна на ${percent}%`,
    score: 'Итоговый балл',
    correct: 'Правильных',
    wrong: 'Неправильных',
    review: 'Посмотреть правильные ответы',
    retry: 'Пройти ещё раз',
    commentPerfect: 'Ни одной ошибки. Тиграну стоит проверить, кто читает его переписку.',
    commentZero: 'Ни одного попадания. Наугад вышло бы лучше, так что это почти талант.',
    commentEven: 'Все темы ты знаешь одинаково. Редкая ровность.',
    comment: (best: string, worst: string) =>
      `Сильнее всего у тебя тема «${best}». А вот «${worst}» стоит обсудить с Тиграном лично.`,
  },
  share: {
    title: 'Поделиться результатом',
    text: (percent: number) =>
      `Я прошёл тест WHO KNOWS TIGRAN? и набрал ${percent}%. А ты насколько хорошо его знаешь?`,
    telegram: 'Telegram',
    whatsapp: 'WhatsApp',
    copyText: 'Скопировать текст',
    copyLink: 'Скопировать ссылку',
    copied: 'Скопировано',
    failed: 'Браузер не дал скопировать. Выдели текст или ссылку выше вручную.',
  },
  leaderboard: {
    title: 'Рейтинг на этом устройстве',
    note: 'Хранится только в этом браузере. Результаты с других телефонов сюда не попадают.',
    anonymous: 'Без имени',
    you: 'эта попытка',
    name: 'Имя',
    score: 'Результат',
    date: 'Дата',
  },
  review: {
    title: 'Разбор ответов',
    back: 'К результату',
    right: 'Верно',
    wrong: 'Мимо',
    yours: 'Твой ответ',
    correct: 'Правильный ответ',
  },
}
