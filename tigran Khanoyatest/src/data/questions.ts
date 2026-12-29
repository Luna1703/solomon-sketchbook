import type { Localized } from '../i18n/types'

export type OptionId = 'a' | 'b' | 'c' | 'd'
export type Category = 'personality' | 'interests' | 'culture' | 'views' | 'dreams' | 'facts'
export type Difficulty = 'easy' | 'medium' | 'hard'

export interface Question {
  /** Постоянный id: по нему хранятся ответы, поэтому после публикации его не меняют. */
  id: string
  category: Category
  difficulty: Difficulty
  text: Localized
  options: Record<OptionId, Localized>
  /** Один вариант или несколько. Если несколько, засчитывается только полный набор. */
  correct: readonly OptionId[]
  /** Комментарий в разборе ответов. */
  explanation: Localized
  /** Строка досье: `lead` видно всегда, `secret` открывается за верный ответ. */
  fact: { lead: Localized; secret: Localized }
}

export const OPTION_IDS: readonly OptionId[] = ['a', 'b', 'c', 'd']

/** Названия и имена, которые на всех языках пишутся одинаково. */
const same = (text: string): Localized => ({ ru: text, en: text, hy: text })

/**
 * Банк вопросов. Чтобы добавить, убрать или поправить вопрос, достаточно этого файла:
 * счётчики, прогресс, досье и подсчёт процентов подстроятся сами.
 */
export const questions: readonly Question[] = [
  {
    id: 'professions',
    category: 'personality',
    difficulty: 'easy',
    text: { ru: 'Кто Тигран по профессии?', en: 'What does Tigran do for a living?', hy: 'Ի՞նչ մասնագիտություն ունի Տիգրանը։' },
    options: {
      a: { ru: 'Программист и музыкант', en: 'Programmer and musician', hy: 'Ծրագրավորող և երաժիշտ' },
      b: { ru: 'Графический дизайнер и юрист', en: 'Graphic designer and lawyer', hy: 'Գրաֆիկական դիզայներ և իրավաբան' },
      c: { ru: 'Архитектор и фотограф', en: 'Architect and photographer', hy: 'Ճարտարապետ և լուսանկարիչ' },
      d: { ru: 'Финансист и переводчик', en: 'Financier and translator', hy: 'Ֆինանսիստ և թարգմանիչ' },
    },
    correct: ['b'],
    explanation: { ru: 'Графический дизайнер и юрист. Он и логотип нарисует, и объяснит, почему его нельзя украсть.', en: 'Graphic designer and lawyer. He will draw your logo and then explain why nobody is allowed to steal it.', hy: 'Գրաֆիկական դիզայներ և իրավաբան։ Լոգոն էլ կնկարի, կբացատրի էլ, թե ինչու չի կարելի այն գողանալ։' },
    fact: {
      lead: { ru: 'Тигран по профессии', en: 'By profession, Tigran is', hy: 'Մասնագիտությամբ՝' },
      secret: { ru: 'графический дизайнер и юрист', en: 'a graphic designer and a lawyer', hy: 'գրաֆիկական դիզայներ և իրավաբան' },
    },
  },
  {
    id: 'instrument',
    category: 'interests',
    difficulty: 'easy',
    text: {
      ru: 'На чём Тигран играет уже много лет?',
      en: 'Which instrument has Tigran been playing for years?',
      hy: 'Ի՞նչ գործիք է նվագում Տիգրանն արդեն երկար տարիներ։',
    },
    options: {
      a: { ru: 'На барабанах', en: 'Drums', hy: 'Հարվածային գործիքներ' },
      b: { ru: 'На пианино', en: 'Piano', hy: 'Դաշնամուր' },
      c: { ru: 'На гитаре', en: 'Guitar', hy: 'Կիթառ' },
      d: { ru: 'На скрипке', en: 'Violin', hy: 'Ջութակ' },
    },
    correct: ['c'],
    explanation: {
      ru: 'На гитаре. Соседи барабанщиков завидуют соседям Тиграна. Соседи скрипачей тоже.',
      en: 'Guitar. People who live next to drummers envy Tigran’s neighbours. So do people who live next to violinists.',
      hy: 'Կիթառ։ Թմբկահարների հարևանները նախանձում են Տիգրանի հարևաններին։ Ջութակահարների հարևանները՝ նույնպես։',
    },
    fact: {
      lead: { ru: 'Уже много лет играет', en: 'For years he has played', hy: 'Երկար տարիներ նվագում է' },
      secret: { ru: 'на гитаре', en: 'the guitar', hy: 'կիթառ' },
    },
  },
  {
    id: 'favourite-band',
    category: 'culture',
    difficulty: 'medium',
    text: { ru: 'Какая группа у Тиграна любимая?', en: 'What is Tigran’s favourite band?', hy: 'Ո՞րն է Տիգրանի սիրելի խումբը։' },
    options: {
      a: same('Pink Floyd'),
      b: same('Coldplay'),
      c: same('Imagine Dragons'),
      d: same('Radiohead'),
    },
    correct: ['a'],
    explanation: { ru: 'Pink Floyd. Ещё один кирпич в стене фактов о Тигране.', en: 'Pink Floyd. Another brick in the wall of facts about Tigran.', hy: 'Pink Floyd։ Եվս մեկ աղյուս Տիգրանի մասին փաստերի պատում։' },
    fact: {
      lead: { ru: 'Любимой группой называет', en: 'His favourite band is', hy: 'Սիրելի խումբը՝' },
      secret: same('Pink Floyd'),
    },
  },
  {
    id: 'guitar-type',
    category: 'interests',
    difficulty: 'hard',
    text: {
      ru: 'Какие электрогитары Тигран ставит выше остальных?',
      en: 'Which electric guitars does Tigran rate above the rest?',
      hy: 'Ո՞ր էլեկտրակիթառներն է Տիգրանը վեր դասում մյուսներից։',
    },
    options: {
      a: { ru: 'Только Stratocaster', en: 'Only the Stratocaster', hy: 'Միայն Stratocaster' },
      b: { ru: 'Telecaster и Les Paul', en: 'Telecaster and Les Paul', hy: 'Telecaster և Les Paul' },
      c: { ru: 'Только классическую гитару', en: 'Only the classical guitar', hy: 'Միայն դասական կիթառ' },
      d: { ru: 'Семиструнные', en: 'Seven-string guitars', hy: 'Յոթլարանի կիթառներ' },
    },
    correct: ['b'],
    explanation: {
      ru: 'Telecaster и Les Paul. Выбирать между ними больно, поэтому правильный ответ: обе. А классическая гитара в вопросе про электрогитары была проверкой на внимательность.',
      en: 'Telecaster and Les Paul. Choosing between them hurts, so the right answer is both. The classical guitar in a question about electric ones was there to check you were awake.',
      hy: 'Telecaster և Les Paul։ Երկուսից մեկն ընտրելը ցավոտ է, դրա համար ճիշտ պատասխանը երկուսն էլ են։ Իսկ դասական կիթառն էլեկտրակիթառների մասին հարցում ուշադրության ստուգում էր։',
    },
    fact: {
      lead: { ru: 'Из электрогитар выбирает', en: 'His electric guitars of choice are the', hy: 'Էլեկտրակիթառներից ընտրում է' },
      secret: { ru: 'Telecaster и Les Paul', en: 'Telecaster and Les Paul', hy: 'Telecaster և Les Paul' },
    },
  },
  {
    id: 'topics',
    category: 'views',
    difficulty: 'easy',
    text: {
      ru: 'О чём с Тиграном можно говорить до утра?',
      en: 'What can you talk about with Tigran until sunrise?',
      hy: 'Ինչի՞ մասին կարելի է Տիգրանի հետ խոսել մինչև լույս։',
    },
    options: {
      a: {
        ru: 'Об истории, философии, психологии и искусстве',
        en: 'History, philosophy, psychology and art',
        hy: 'Պատմության, փիլիսոփայության, հոգեբանության և արվեստի',
      },
      b: { ru: 'Только о спорте', en: 'Only sports', hy: 'Միայն սպորտի' },
      c: { ru: 'Только об экономике', en: 'Only economics', hy: 'Միայն տնտեսության' },
      d: { ru: 'Об устройстве автомобилей', en: 'How cars are engineered', hy: 'Ավտոմեքենաների կառուցվածքի' },
    },
    correct: ['a'],
    explanation: {
      ru: 'Об истории, философии, психологии и искусстве. Слово «только» в двух вариантах выдавало их с головой: одной темой тут не обойтись.',
      en: 'History, philosophy, psychology and art. The word “only” gave two of the options away: one topic is never enough here.',
      hy: 'Պատմության, փիլիսոփայության, հոգեբանության և արվեստի մասին։ «Միայն» բառը երկու տարբերակի գաղտնիքն անմիջապես բացում էր. այստեղ մեկ թեմայով յոլա չես գնա։',
    },
    fact: {
      lead: { ru: 'Больше всего его интересуют', en: 'What interests him most:', hy: 'Ամենից շատ նրան հետաքրքրում են' },
      secret: {
        ru: 'история, философия, психология и искусство',
        en: 'history, philosophy, psychology and art',
        hy: 'պատմությունը, փիլիսոփայությունը, հոգեբանությունը և արվեստը',
      },
    },
  },
  {
    id: 'director',
    category: 'culture',
    difficulty: 'medium',
    text: {
      ru: 'Фильмы какого режиссёра Тигран особенно любит?',
      en: 'Whose films does Tigran especially love?',
      hy: 'Ո՞ր ռեժիսորի ֆիլմերն է Տիգրանը հատկապես սիրում։',
    },
    options: {
      a: { ru: 'Квентина Тарантино', en: 'Quentin Tarantino', hy: 'Քվենտին Տարանտինոյի' },
      b: { ru: 'Джеймса Кэмерона', en: 'James Cameron', hy: 'Ջեյմս Քեմերոնի' },
      c: { ru: 'Майкла Бэя', en: 'Michael Bay', hy: 'Մայքլ Բեյի' },
      d: { ru: 'Кристофера Нолана', en: 'Christopher Nolan', hy: 'Քրիստոֆեր Նոլանի' },
    },
    correct: ['a'],
    explanation: {
      ru: 'Квентина Тарантино. Длинные разговоры, хорошая музыка и чувство, что сейчас что-то случится. Нолан тоже был близко, но во сне внутри сна.',
      en: 'Quentin Tarantino. Long conversations, great music and a feeling that something is about to happen. Nolan came close too, but in a dream within a dream.',
      hy: 'Քվենտին Տարանտինոյի։ Երկար խոսակցություններ, լավ երաժշտություն և զգացողություն, որ հիմա ինչ-որ բան է լինելու։ Նոլանն էլ էր մոտ, բայց երազի մեջ տեսած երազում։',
    },
    fact: {
      lead: { ru: 'Среди любимых режиссёров у него', en: 'One of his favourite directors is', hy: 'Սիրելի ռեժիսորներից մեկը՝' },
      secret: { ru: 'Квентин Тарантино', en: 'Quentin Tarantino', hy: 'Քվենտին Տարանտինո' },
    },
  },
  {
    id: 'game-universe',
    category: 'interests',
    difficulty: 'easy',
    text: { ru: 'О какой вселенной не стоит заговаривать с Тиграном, если спешишь?', en: 'Which universe should you never bring up around Tigran if you’re in a hurry?', hy: 'Ո՞ր տիեզերքի մասին չարժե խոսք բացել Տիգրանի մոտ, եթե շտապում ես։' },
    options: {
      a: same('Skyrim'),
      b: same('My Little Pony'),
      c: same('Minecraft'),
      d: same('The Sims'),
    },
    correct: ['a'],
    explanation: { ru: 'Skyrim. Тема, от которой быстро не уйти, особенно если тебе прострелили колено.', en: 'Skyrim. A topic you can’t walk away from quickly, especially with an arrow in the knee.', hy: 'Skyrim։ Թեմա, որից արագ չես փախչի, հատկապես եթե ծնկիդ նետ է դիպել։' },
    fact: {
      lead: { ru: 'Особенно любит обсуждать', en: 'He especially loves discussing', hy: 'Հատկապես սիրում է քննարկել' },
      secret: same('Skyrim'),
    },
  },
  {
    id: 'villains',
    category: 'culture',
    difficulty: 'hard',
    text: { ru: 'Какие два злодея у Тиграна любимые?', en: 'Which two villains are Tigran’s favourites?', hy: 'Ո՞ր երկու չարագործներն են Տիգրանի սիրելիները։' },
    options: {
      a: { ru: 'Джокер из «Тёмного рыцаря»', en: 'The Joker from The Dark Knight', hy: 'Ջոքերը «Մութ ասպետից»' },
      b: { ru: 'Дарт Вейдер из «Звёздных войн»', en: 'Darth Vader from Star Wars', hy: 'Դարթ Վեյդերը «Աստղային պատերազմներից»' },
      c: { ru: 'Ганнибал Лектер из «Молчания ягнят»', en: 'Hannibal Lecter from The Silence of the Lambs', hy: 'Հանիբալ Լեկտերը «Գառների լռությունից»' },
      d: { ru: 'Кроули из «Сверхъестественного»', en: 'Crowley from Supernatural', hy: 'Քրոուլին «Գերբնականից»' },
    },
    correct: ['c', 'd'],
    explanation: { ru: 'Ганнибал Лектер и Кроули. Людоед с безупречным вкусом и Король Ада в хорошем костюме. Манеры здесь важнее морали.', en: 'Hannibal Lecter and Crowley. A cannibal with impeccable taste and the King of Hell in a good suit. Manners matter more than morals here.', hy: 'Հանիբալ Լեկտերը և Քրոուլին։ Անթերի ճաշակով մարդակեր և լավ կոստյումով Դժոխքի արքա։ Այստեղ պահվածքն ավելի կարևոր է, քան բարոյականությունը։' },
    fact: {
      lead: { ru: 'Любимыми злодеями считает', en: 'His favourite villains are', hy: 'Սիրելի չարագործները՝' },
      secret: { ru: 'Ганнибала Лектера и Кроули', en: 'Hannibal Lecter and Crowley', hy: 'Հանիբալ Լեկտերը և Քրոուլին' },
    },
  },
  {
    id: 'feedback',
    category: 'personality',
    difficulty: 'easy',
    text: {
      ru: 'Как правильно критиковать работу Тиграна?',
      en: 'What is the right way to critique Tigran’s work?',
      hy: 'Ինչպե՞ս է ճիշտ քննադատել Տիգրանի աշխատանքը։',
    },
    options: {
      a: { ru: 'Никак, только хвалить', en: 'You don’t, compliments only', hy: 'Ոչ մի կերպ, միայն գովել' },
      b: { ru: 'Очень мягко, чтобы не обидеть', en: 'Very gently, so as not to offend', hy: 'Շատ մեղմ, որ չնեղանա' },
      c: {
        ru: 'Честно, с аргументами и без подхалимства',
        en: 'Honestly, with arguments and no flattery',
        hy: 'Ազնիվ, փաստարկներով և առանց շողոքորթության',
      },
      d: { ru: 'Лучше вообще промолчать', en: 'Better to say nothing at all', hy: 'Ավելի լավ է ընդհանրապես լռել' },
    },
    correct: ['c'],
    explanation: {
      ru: 'Честно, с аргументами и без подхалимства. Так что если тест не понравился, можно сказать прямо. Только с аргументами.',
      en: 'Honestly, with arguments and no flattery. So if you hated this quiz, say it straight. Just bring arguments.',
      hy: 'Ազնիվ, փաստարկներով և առանց շողոքորթության։ Այնպես որ, եթե թեստը դուրդ չեկավ, կարող ես ուղիղ ասել։ Միայն թե՝ փաստարկներով։',
    },
    fact: {
      lead: { ru: 'В ответ на свою работу хочет слышать', en: 'About his work he wants to hear', hy: 'Իր աշխատանքի մասին ուզում է լսել' },
      secret: {
        ru: 'честную, аргументированную критику без подхалимства',
        en: 'honest, reasoned criticism without flattery',
        hy: 'ազնիվ, փաստարկված քննադատություն՝ առանց շողոքորթության',
      },
    },
  },
  {
    id: 'debate',
    category: 'views',
    difficulty: 'easy',
    text: {
      ru: 'Что для Тиграна главное в хорошем споре?',
      en: 'What matters most to Tigran in a good debate?',
      hy: 'Ի՞նչն է Տիգրանի համար գլխավորը լավ վեճի մեջ։',
    },
    options: {
      a: { ru: 'Победить любой ценой', en: 'Winning at any cost', hy: 'Հաղթել ամեն գնով' },
      b: { ru: 'Убедиться, что он прав', en: 'Confirming he was right', hy: 'Համոզվել, որ ինքը ճիշտ է' },
      c: {
        ru: 'Аргументы, логика и право изменить мнение',
        en: 'Arguments, logic and the right to change your mind',
        hy: 'Փաստարկները, տրամաբանությունը և կարծիքը փոխելու իրավունքը',
      },
      d: { ru: 'Чтобы собеседник согласился', en: 'Getting the other person to agree', hy: 'Որ զրուցակիցը համաձայնի' },
    },
    correct: ['c'],
    explanation: {
      ru: 'Аргументы, логика и право изменить мнение. Быстрое «да, ты прав» здесь не победа, а испорченный вечер.',
      en: 'Arguments, logic and the right to change your mind. A quick “yeah, you’re right” is not a victory here, it is a ruined evening.',
      hy: 'Փաստարկները, տրամաբանությունը և կարծիքը փոխելու իրավունքը։ Արագ ասված «հա, ճիշտ ես»-ն այստեղ հաղթանակ չէ, այլ փչացած երեկո։',
    },
    fact: {
      lead: { ru: 'В споре ценит', en: 'In a debate he values', hy: 'Վեճի մեջ գնահատում է' },
      secret: {
        ru: 'аргументы, логику и возможность пересмотреть позицию',
        en: 'arguments, logic and a chance to rethink his position',
        hy: 'փաստարկները, տրամաբանությունը և դիրքորոշումը վերանայելու հնարավորությունը',
      },
    },
  },
  {
    id: 'content-format',
    category: 'dreams',
    difficulty: 'medium',
    text: {
      ru: 'Какой блог Тигран думал вести?',
      en: 'What kind of blog did Tigran think about running?',
      hy: 'Ինչպիսի՞ բլոգ էր Տիգրանը մտածում վարել։',
    },
    options: {
      a: { ru: 'Только о путешествиях', en: 'Strictly about travel', hy: 'Միայն ճամփորդությունների մասին' },
      b: {
        ru: 'Об искусстве, науке, истории и интересных идеях',
        en: 'About art, science, history and interesting ideas',
        hy: 'Արվեստի, գիտության, պատմության և հետաքրքիր գաղափարների մասին',
      },
      c: { ru: 'О спортивных тренировках', en: 'About working out', hy: 'Մարզումների մասին' },
      d: { ru: 'С игровыми стримами', en: 'With gaming streams', hy: 'Խաղային սթրիմներով' },
    },
    correct: ['b'],
    explanation: {
      ru: 'Интеллектуальный блог об искусстве, науке, истории и идеях. Подходов со штангой в сценарии не предусмотрено, подходы к философии возможны.',
      en: 'An intellectual blog about art, science, history and ideas. No heavy lifting planned, except for the philosophical kind.',
      hy: 'Ինտելեկտուալ բլոգ արվեստի, գիտության, պատմության և գաղափարների մասին։ Ծանրաձողի մոտեցումներ սցենարում չկան, փիլիսոփայական մոտեցումները հնարավոր են։',
    },
    fact: {
      lead: { ru: 'Думал завести', en: 'He thought about starting', hy: 'Մտածում էր բացել' },
      secret: {
        ru: 'интеллектуальный блог об искусстве, науке, истории и интересных идеях',
        en: 'an intellectual blog about art, science, history and interesting ideas',
        hy: 'ինտելեկտուալ բլոգ արվեստի, գիտության, պատմության և հետաքրքիր գաղափարների մասին',
      },
    },
  },
  {
    id: 'quality',
    category: 'personality',
    difficulty: 'medium',
    text: {
      ru: 'Какой навык Тигран хочет развивать в своих проектах?',
      en: 'Which skill does Tigran want to develop through his projects?',
      hy: 'Ի՞նչ հմտություն է Տիգրանն ուզում զարգացնել իր նախագծերում։',
    },
    options: {
      a: {
        ru: 'Делать интересный и содержательный контент',
        en: 'Making interesting content with substance',
        hy: 'Հետաքրքիր և բովանդակալից կոնտենտ ստեղծելը',
      },
      b: { ru: 'Оставаться в тени', en: 'Staying in the shadows', hy: 'Ստվերում մնալը' },
      c: { ru: 'Копировать чужие идеи', en: 'Copying other people’s ideas', hy: 'Ուրիշների գաղափարները պատճենելը' },
      d: { ru: 'Работать только в одиночку', en: 'Working strictly alone', hy: 'Միայն մենակ աշխատելը' },
    },
    correct: ['a'],
    explanation: {
      ru: 'Делать интересный и содержательный контент. Тот, кто хочет оставаться в тени, вряд ли сделал бы о себе целый тест.',
      en: 'Making interesting content with substance. Someone who wants to stay in the shadows would hardly make a whole quiz about himself.',
      hy: 'Հետաքրքիր և բովանդակալից կոնտենտ ստեղծելը։ Ստվերում մնալ ցանկացողը դժվար թե իր մասին մի ամբողջ թեստ սարքեր։',
    },
    fact: {
      lead: { ru: 'В своих проектах развивает', en: 'In his projects he works on', hy: 'Նախագծերում զարգացնում է' },
      secret: {
        ru: 'умение создавать интересный и содержательный контент',
        en: 'making interesting content with substance',
        hy: 'հետաքրքիր և բովանդակալից կոնտենտ ստեղծելու հմտությունը',
      },
    },
  },
  {
    id: 'blog-name',
    category: 'dreams',
    difficulty: 'hard',
    text: {
      ru: 'Какое название Тигран придумал для личного блога?',
      en: 'What name did Tigran come up with for his personal blog?',
      hy: 'Ի՞նչ անուն է Տիգրանը հորինել իր անձնական բլոգի համար։',
    },
    options: {
      a: same('mTHEqer'),
      b: same('Tech Armenia'),
      c: same('Daily Tigran'),
      d: same('Design Life'),
    },
    correct: ['a'],
    explanation: {
      ru: 'mTHEqer. Остальные варианты можно хотя бы прочитать вслух с первого раза, это и должно было насторожить.',
      en: 'mTHEqer. You can read all the others out loud on the first try, and that should have made you suspicious.',
      hy: 'mTHEqer։ Մյուս տարբերակները գոնե կարելի է առաջին փորձից բարձրաձայն կարդալ, հենց դա էլ պիտի կասկած հարուցեր։',
    },
    fact: {
      lead: { ru: 'Личный блог придумал назвать', en: 'The name he invented for his blog is', hy: 'Անձնական բլոգի անունը՝' },
      secret: same('mTHEqer'),
    },
  },
  {
    id: 'ai-name',
    category: 'dreams',
    difficulty: 'medium',
    text: { ru: 'Как бы Тигран назвал своего ИИ-ассистента?', en: 'What would Tigran name his AI assistant?', hy: 'Ինչպե՞ս կանվաներ Տիգրանն իր ԱԲ օգնականին։' },
    options: {
      a: same('JARVIS'),
      b: same('Alfred'),
      c: same('Luna'),
      d: same('Friday'),
    },
    correct: ['c'],
    explanation: { ru: 'Luna. JARVIS занят у Старка, а Luna звучит так, будто ей можно доверить ночные мысли.', en: 'Luna. JARVIS is busy working for Stark, and Luna sounds like someone you could trust with your late-night thoughts.', hy: 'Luna։ JARVIS-ը զբաղված է Սթարքի մոտ, իսկ Luna-ն հնչում է այնպես, ասես նրան կարելի է վստահել գիշերային մտքերը։' },
    fact: {
      lead: { ru: 'Своего ИИ-ассистента назвал бы', en: 'He would name his AI assistant', hy: 'Իր ԱԲ օգնականին կանվաներ' },
      secret: same('Luna'),
    },
  },
  {
    id: 'business',
    category: 'dreams',
    difficulty: 'medium',
    text: {
      ru: 'Какое заведение Тигран мечтал открыть?',
      en: 'What kind of place did Tigran dream of opening?',
      hy: 'Ի՞նչ վայր էր Տիգրանը երազում բացել։',
    },
    options: {
      a: { ru: 'Кофейню-библиотеку', en: 'A library café', hy: 'Սրճարան-գրադարան' },
      b: { ru: 'Автомойку', en: 'A car wash', hy: 'Ավտոլվացման կետ' },
      c: { ru: 'Сеть супермаркетов', en: 'A supermarket chain', hy: 'Սուպերմարկետների ցանց' },
      d: { ru: 'Автосервис', en: 'A car repair shop', hy: 'Ավտոսպասարկման կետ' },
    },
    correct: ['a'],
    explanation: {
      ru: 'Кофейню-библиотеку. Место, где можно три часа сидеть с одной чашкой и называть это чтением. Автомойка так не умеет.',
      en: 'A library café. A place where you can sit for three hours over one cup and call it reading. A car wash can’t do that.',
      hy: 'Սրճարան-գրադարան։ Տեղ, որտեղ կարելի է երեք ժամ նստել մեկ բաժակ սուրճով և դա անվանել ընթերցանություն։ Ավտոլվացման կետը դա չի կարող։',
    },
    fact: {
      lead: { ru: 'Мечтал открыть', en: 'He dreamed of opening', hy: 'Երազում էր բացել' },
      secret: { ru: 'кофейню-библиотеку', en: 'a library café', hy: 'սրճարան-գրադարան' },
    },
  },
  {
    id: 'place',
    category: 'dreams',
    difficulty: 'medium',
    text: {
      ru: 'Где Тигран мечтал пожить и воплотить свои планы?',
      en: 'Where did Tigran dream of living and making his plans happen?',
      hy: 'Որտե՞ղ էր Տիգրանը երազում ապրել և իրագործել իր ծրագրերը։',
    },
    options: {
      a: { ru: 'В США: в Нью-Йорке или Сиэтле', en: 'The USA: New York or Seattle', hy: 'ԱՄՆ-ում՝ Նյու Յորքում կամ Սիեթլում' },
      b: { ru: 'В Японии: в Токио или Киото', en: 'Japan: Tokyo or Kyoto', hy: 'Ճապոնիայում՝ Տոկիոյում կամ Կիոտոյում' },
      c: { ru: 'В Австралии: в Сиднее или Мельбурне', en: 'Australia: Sydney or Melbourne', hy: 'Ավստրալիայում՝ Սիդնեյում կամ Մելբուռնում' },
      d: { ru: 'В Исландии: в Рейкьявике или Акюрейри', en: 'Iceland: Reykjavik or Akureyri', hy: 'Իսլանդիայում՝ Ռեյկյավիկում կամ Ակուրեյրիում' },
    },
    correct: ['a'],
    explanation: {
      ru: 'В США, в Нью-Йорке или Сиэтле. Один город не спит, во втором всё время дождь. Для нуара подходят оба.',
      en: 'The USA, in New York or Seattle. One never sleeps, the other never stops raining. Both work for noir.',
      hy: 'ԱՄՆ-ում՝ Նյու Յորքում կամ Սիեթլում։ Մեկը երբեք չի քնում, մյուսում անընդհատ անձրև է։ Նուարին երկուսն էլ սազում են։',
    },
    fact: {
      lead: { ru: 'Пожить и воплотить планы хотел бы', en: 'He dreamed of living', hy: 'Երազում էր ապրել' },
      secret: { ru: 'в США, в Нью-Йорке или Сиэтле', en: 'in the USA, in New York or Seattle', hy: 'ԱՄՆ-ում՝ Նյու Յորքում կամ Սիեթլում' },
    },
  },
  {
    id: 'middle-name',
    category: 'facts',
    difficulty: 'hard',
    text: {
      ru: 'Какое у Тиграна второе имя?',
      en: 'What is Tigran’s middle name?',
      hy: 'Ո՞րն է Տիգրանի երկրորդ անունը։',
    },
    options: {
      a: { ru: 'Давид', en: 'David', hy: 'Դավիթ' },
      b: { ru: 'Левон', en: 'Levon', hy: 'Լևոն' },
      c: { ru: 'Самсон', en: 'Samson', hy: 'Սամսոն' },
      d: { ru: 'Соломон', en: 'Solomon', hy: 'Սողոմոն' },
    },
    correct: ['d'],
    explanation: {
      ru: 'Соломон. От человека с таким именем ждут мудрых решений. Будем считать, что целый тест о себе и есть одно из них.',
      en: 'Solomon. With a name like that, people expect wise decisions. Let’s agree that a whole quiz about himself is one of them.',
      hy: 'Սողոմոն։ Այդպիսի անունով մարդուց իմաստուն որոշումներ են սպասում։ Համարենք, որ իր մասին այս թեստը դրանցից մեկն է։',
    },
    fact: {
      lead: { ru: 'Его второе имя', en: 'His middle name is', hy: 'Երկրորդ անունը՝' },
      secret: { ru: 'Соломон', en: 'Solomon', hy: 'Սողոմոն' },
    },
  },
  {
    id: 'car',
    category: 'facts',
    difficulty: 'medium',
    text: {
      ru: 'На чём Тигран ездит сейчас?',
      en: 'What does Tigran drive these days?',
      hy: 'Ի՞նչ մեքենա է վարում Տիգրանը հիմա։',
    },
    options: {
      a: same('BMW E46'),
      b: same('Deepal S05'),
      c: same('Mercedes W124'),
      d: same('Tesla Model 3'),
    },
    correct: ['b'],
    explanation: {
      ru: 'Deepal S05. По законам нуара герою положен старый Mercedes в тумане, но герой выбрал другую машину.',
      en: 'Deepal S05. By the laws of noir the hero gets an old Mercedes in the fog, but this hero picked something else.',
      hy: 'Deepal S05։ Նուարի օրենքներով հերոսին հասնում է հին Mercedes մառախուղի մեջ, բայց հերոսն այլ մեքենա է ընտրել։',
    },
    fact: {
      lead: { ru: 'Ездит', en: 'He drives', hy: 'Վարում է' },
      secret: { ru: 'на Deepal S05', en: 'a Deepal S05', hy: 'Deepal S05' },
    },
  },
  {
    id: 'perfume',
    category: 'facts',
    difficulty: 'medium',
    text: {
      ru: 'Какие ароматы Тигран любит?',
      en: 'What kind of fragrance does Tigran go for?',
      hy: 'Ինչպիսի՞ բույրեր է սիրում Տիգրանը։',
    },
    options: {
      a: { ru: 'Лёгкие цветочные', en: 'Light and floral', hy: 'Թեթև, ծաղկային' },
      b: { ru: 'Тёмные, насыщенные, дымные и древесные', en: 'Dark, rich, smoky and woody', hy: 'Մուգ, հագեցած, ծխային և փայտային' },
      c: { ru: 'Только цитрусовые', en: 'Citrus only', hy: 'Միայն ցիտրուսային' },
      d: { ru: 'Сладкие, как в детстве', en: 'Sweet, like childhood candy', hy: 'Քաղցր, ինչպես մանկության մեջ' },
    },
    correct: ['b'],
    explanation: {
      ru: 'Тёмные, насыщенные, дымные и древесные. Если бы у этого сайта был запах, он был бы таким же.',
      en: 'Dark, rich, smoky and woody. If this website had a smell, it would be exactly that.',
      hy: 'Մուգ, հագեցած, ծխային և փայտային։ Եթե այս կայքը բույր ունենար, հենց այդպիսին կլիներ։',
    },
    fact: {
      lead: { ru: 'Ароматы предпочитает', en: 'The scents he likes are', hy: 'Սիրելի բույրերը՝' },
      secret: { ru: 'тёмные, насыщенные, дымные и древесные', en: 'dark, rich, smoky and woody', hy: 'մուգ, հագեցած, ծխային և փայտային' },
    },
  },
  {
    id: 'summer-shoes',
    category: 'facts',
    difficulty: 'medium',
    text: { ru: 'Какую обувь Тигран предпочёл бы летом?', en: 'Which shoes would Tigran pick for summer?', hy: 'Ո՞ր կոշիկները կնախընտրեր Տիգրանն ամռանը։' },
    options: {
      a: same('Nike Air Force'),
      b: same('Dr. Martens'),
      c: same('Converse'),
      d: same('Adidas Samba'),
    },
    correct: ['c'],
    explanation: { ru: 'Converse. Лёгкие, простые и не задают лишних вопросов. Dr. Martens в жару тоже вариант, но только для сильных духом.', en: 'Converse. Light, simple and they don’t ask questions. Dr. Martens in the heat are an option too, but only for the strong in spirit.', hy: 'Converse։ Թեթև են, պարզ և ավելորդ հարցեր չեն տալիս։ Շոգին Dr. Martens-ն էլ է տարբերակ, բայց միայն ոգով ուժեղների համար։' },
    fact: {
      lead: { ru: 'Летом из обуви выбрал бы', en: 'In summer he would wear', hy: 'Ամռանը կընտրեր' },
      secret: same('Converse'),
    },
  },
  {
    id: 'cartoon',
    category: 'culture',
    difficulty: 'hard',
    text: { ru: 'Какой у Тиграна любимый мультик?', en: 'What is Tigran’s favourite cartoon?', hy: 'Ո՞րն է Տիգրանի սիրելի մուլտֆիլմը։' },
    options: {
      a: { ru: '«Рик и Морти»', en: 'Rick and Morty', hy: 'Rick and Morty' },
      b: { ru: '«Гравити Фолз»', en: 'Gravity Falls', hy: 'Gravity Falls' },
      c: { ru: '«Время приключений»', en: 'Adventure Time', hy: 'Adventure Time' },
      d: { ru: '«Аватар: Легенда об Аанге»', en: 'Avatar: The Last Airbender', hy: 'Avatar: The Last Airbender' },
    },
    correct: ['b'],
    explanation: { ru: '«Гравити Фолз». Тайны, шифры и второе дно в каждой серии. После этого тест с досье и красными нитями уже не удивляет.', en: 'Gravity Falls. Secrets, ciphers and a hidden layer in every episode. After that, a quiz with case files and red string is no surprise.', hy: 'Gravity Falls։ Գաղտնիքներ, ծածկագրեր և թաքնված իմաստ ամեն սերիայում։ Դրանից հետո գործերով ու կարմիր թելերով թեստն այլևս չի զարմացնում։' },
    fact: {
      lead: { ru: 'Любимым мультиком считает', en: 'His favourite cartoon is', hy: 'Սիրելի մուլտֆիլմը՝' },
      secret: { ru: '«Гравити Фолз»', en: 'Gravity Falls', hy: 'Gravity Falls' },
    },
  },
]
