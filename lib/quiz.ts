import type { DIRECTION_CATEGORIES } from "./colleges"

export type Direction = (typeof DIRECTION_CATEGORIES)[number]

export type QuizOption = {
  label: string
  directions: Direction[]
}

export type QuizQuestion = {
  id: number
  question: string
  options: QuizOption[]
}

export const quizQuestions: QuizQuestion[] = [
  {
    id: 1,
    question: "Что тебе ближе всего по духу?",
    options: [
      { label: "Работать с кодом и технологиями", directions: ["IT / Программирование"] },
      { label: "Помогать людям и заботиться о здоровье", directions: ["Медицина"] },
      { label: "Создавать красивые вещи и дизайн", directions: ["Дизайн"] },
      { label: "Считать, планировать, управлять деньгами", directions: ["Экономика"] },
    ],
  },
  {
    id: 2,
    question: "Какой школьный предмет тебе даётся легче всего?",
    options: [
      { label: "Информатика и математика", directions: ["IT / Программирование", "Экономика"] },
      { label: "Биология и химия", directions: ["Медицина"] },
      { label: "Рисование и искусство", directions: ["Дизайн"] },
      { label: "Иностранные языки", directions: ["Языки"] },
      { label: "Обществознание и право", directions: ["Юриспруденция"] },
    ],
  },
  {
    id: 3,
    question: "Как ты предпочитаешь решать задачи?",
    options: [
      { label: "Логически, по алгоритму", directions: ["IT / Программирование"] },
      { label: "Внимательно и ответственно к деталям", directions: ["Медицина", "Юриспруденция"] },
      { label: "Творчески и нестандартно", directions: ["Дизайн"] },
      { label: "Через переговоры и общение", directions: ["Языки", "Экономика"] },
    ],
  },
  {
    id: 4,
    question: "В какой атмосфере ты хотел бы работать?",
    options: [
      { label: "IT-компания или стартап", directions: ["IT / Программирование"] },
      { label: "Больница или клиника", directions: ["Медицина"] },
      { label: "Творческая студия", directions: ["Дизайн"] },
      { label: "Банк или офис компании", directions: ["Экономика"] },
      { label: "Международная организация", directions: ["Языки", "Юриспруденция"] },
    ],
  },
  {
    id: 5,
    question: "Что для тебя главное в будущей профессии?",
    options: [
      { label: "Высокая зарплата и востребованность", directions: ["IT / Программирование", "Экономика"] },
      { label: "Приносить пользу людям", directions: ["Медицина"] },
      { label: "Свобода самовыражения", directions: ["Дизайн"] },
      { label: "Справедливость и порядок", directions: ["Юриспруденция"] },
      { label: "Общение и путешествия", directions: ["Языки"] },
    ],
  },
  {
    id: 6,
    question: "Какое занятие тебе больше по душе в свободное время?",
    options: [
      { label: "Разбираться в гаджетах и играх", directions: ["IT / Программирование"] },
      { label: "Ухаживать за близкими, волонтёрство", directions: ["Медицина"] },
      { label: "Рисовать, снимать, монтировать", directions: ["Дизайн"] },
      { label: "Читать про экономику и бизнес", directions: ["Экономика"] },
      { label: "Смотреть фильмы на языке оригинала", directions: ["Языки"] },
    ],
  },
]

export function calculateResult(answers: Direction[][]): Direction[] {
  const scores: Record<string, number> = {}
  for (const dirs of answers) {
    for (const d of dirs) {
      scores[d] = (scores[d] || 0) + 1
    }
  }
  const sorted = Object.entries(scores).sort((a, b) => b[1] - a[1])
  const top = sorted.slice(0, 2).map(([dir]) => dir as Direction)
  return top.length ? top : (["IT / Программирование"] as Direction[])
}
