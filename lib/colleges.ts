export type College = {
  id: number
  name: string
  shortName: string
  logo: string
  image: string
  city: string
  address: string
  landmark: string
  directions: string[]
  priceKgs: number
  priceUsd: number
  duration: string
  baseGrade: string[]
  form: "Очная" | "Дистанционная" | "Вечерняя"
  website: string
  description: string
  requirements: string[]
  features: string[]
  popular?: boolean
}

// Единый список направлений для фильтров
export const DIRECTION_CATEGORIES = [
  "IT / Программирование",
  "Медицина",
  "Дизайн",
  "Экономика",
  "Языки",
  "Юриспруденция",
] as const

export const FORMS = ["Очная", "Дистанционная", "Вечерняя"] as const
export const BASE_GRADES = ["9 класс", "11 класс"] as const

export const collegesData: College[] = [
  {
    id: 1,
    name: "Колледж АУЦА (Technical School of AUCA)",
    shortName: "TS AUCA",
    logo: "https://images.unsplash.com/photo-1562774053-701939374585?auto=format&fit=crop&q=80&w=400",
    image:
      "https://images.unsplash.com/photo-1541829070764-84a7d30dd3f3?auto=format&fit=crop&q=80&w=1000",
    city: "Бишкек",
    address: "ул. Аалы Токомбаева, 7/6",
    landmark: "рядом с ТЦ «Дордой Плаза», мкр. Асанбай",
    directions: ["IT / Программирование", "Дизайн", "Экономика"],
    priceKgs: 260000,
    priceUsd: 2900,
    duration: "3 года",
    baseGrade: ["9 класс", "11 класс"],
    form: "Очная",
    website: "https://www.auca.kg",
    description:
      "Инновационный колледж при Американском Университете в Центральной Азии. Обучение на английском и русском языках по международным стандартам.",
    requirements: [
      "Аттестат об окончании 9 или 11 класса",
      "Вступительное тестирование по английскому языку",
      "Собеседование с приёмной комиссией",
    ],
    features: ["Обучение на английском", "Современный кампус", "Диплом международного образца"],
    popular: true,
  },
  {
    id: 2,
    name: "Международный колледж «Ала-Тоо» (IT & Business College)",
    shortName: "Ala-Too College",
    logo: "https://images.unsplash.com/photo-1523050854058-8df90110c9f1?auto=format&fit=crop&q=80&w=400",
    image:
      "https://images.unsplash.com/photo-1523240795612-9a054b0db644?auto=format&fit=crop&q=80&w=1000",
    city: "Бишкек",
    address: "мкр. Тунгуч, ул. Анкара, 1/8",
    landmark: "рядом с университетом «Ала-Тоо», мкр. Тунгуч",
    directions: ["IT / Программирование", "Дизайн", "Экономика", "Языки"],
    priceKgs: 140000,
    priceUsd: 1550,
    duration: "2 года 10 месяцев",
    baseGrade: ["9 класс", "11 класс"],
    form: "Очная",
    website: "https://alatoo.edu.kg",
    description:
      "Один из лидеров в сфере IT-образования среднего звена в Бишкеке. Сильный упор на практическое программирование и иностранные языки.",
    requirements: [
      "Аттестат об окончании 9 или 11 класса",
      "Вступительное собеседование",
      "Мотивационная беседа",
    ],
    features: ["Сильная IT-база", "Английский и турецкий языки", "Современные лаборатории"],
    popular: true,
  },
  {
    id: 3,
    name: "Колледж КРСУ (Кыргызско-Российский Славянский Университет)",
    shortName: "Колледж КРСУ",
    logo: "https://images.unsplash.com/photo-1592280771190-3e2e4d571952?auto=format&fit=crop&q=80&w=400",
    image:
      "https://images.unsplash.com/photo-1562774053-701939374585?auto=format&fit=crop&q=80&w=1000",
    city: "Бишкек",
    address: "ул. Киевская, 44",
    landmark: "центр города, рядом с площадью «Ала-Тоо»",
    directions: ["Экономика", "Юриспруденция", "Дизайн", "IT / Программирование"],
    priceKgs: 55000,
    priceUsd: 610,
    duration: "2 года 10 месяцев",
    baseGrade: ["9 класс", "11 класс"],
    form: "Очная",
    website: "https://krsu.edu.kg",
    description:
      "Среднее профессиональное образование при КРСУ. Высокий уровень подготовки и возможность продолжить обучение в университете.",
    requirements: [
      "Аттестат об окончании 9 или 11 класса",
      "Средний балл аттестата не ниже 3.5",
      "Собеседование по выбранной специальности",
    ],
    features: ["Диплом гособразца КР и РФ", "Доступная цена", "Центр города"],
    popular: true,
  },
  {
    id: 4,
    name: "Бишкекский финансово-экономический техникум (БФЭТ)",
    shortName: "БФЭТ им. А. Токтоналиева",
    logo: "https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?auto=format&fit=crop&q=80&w=400",
    image:
      "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&q=80&w=1000",
    city: "Бишкек",
    address: "бульвар Эркиндик, 57",
    landmark: "исторический центр, рядом с Дубовым парком",
    directions: ["Экономика", "Юриспруденция"],
    priceKgs: 42000,
    priceUsd: 470,
    duration: "1 год 10 месяцев",
    baseGrade: ["9 класс", "11 класс"],
    form: "Очная",
    website: "http://bfet.kg",
    description:
      "Старейшее и престижное учебное заведение финансового профиля в Кыргызстане.",
    requirements: [
      "Аттестат об окончании 9 или 11 класса",
      "Приём по конкурсу аттестатов",
      "Заявление и пакет документов",
    ],
    features: ["Исторический центр", "Сильный преподавательский состав", "Практика в банках"],
    popular: true,
  },
  {
    id: 5,
    name: "Бишкекский Медицинский Колледж (БМК)",
    shortName: "БМК",
    logo: "https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&q=80&w=400",
    image:
      "https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?auto=format&fit=crop&q=80&w=1000",
    city: "Бишкек",
    address: "ул. Логвиненко, 18",
    landmark: "центр, рядом с Ошским рынком",
    directions: ["Медицина"],
    priceKgs: 48000,
    priceUsd: 530,
    duration: "2 года 10 месяцев",
    baseGrade: ["9 класс", "11 класс"],
    form: "Очная",
    website: "https://bmk.kg",
    description:
      "Главный государственный медицинский колледж Бишкека, готовящий квалифицированный средний медицинский персонал.",
    requirements: [
      "Аттестат об окончании 9 или 11 класса",
      "Тестирование по биологии и химии",
      "Медицинская справка о состоянии здоровья",
    ],
    features: ["Государственный диплом", "Практика в клиниках Бишкека", "Высокая востребованность"],
  },
  {
    id: 6,
    name: "Гуманитарно-Технический Колледж при КГТУ (Политех)",
    shortName: "ГТК КГТУ",
    logo: "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&q=80&w=400",
    image:
      "https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&q=80&w=1000",
    city: "Бишкек",
    address: "пр. Чынгыза Айтматова, 66",
    landmark: "рядом с КГТУ им. И. Раззакова, мкр. Аламедин-1",
    directions: ["IT / Программирование", "Дизайн", "Экономика"],
    priceKgs: 45000,
    priceUsd: 500,
    duration: "2 года 10 месяцев",
    baseGrade: ["9 класс", "11 класс"],
    form: "Очная",
    website: "https://kstu.kg",
    description:
      "Технический колледж с мощной лабораторной базой КГТУ им. И. Раззакова.",
    requirements: [
      "Аттестат об окончании 9 или 11 класса",
      "Конкурс аттестатов",
      "Собеседование по техническим дисциплинам",
    ],
    features: ["Техническая база", "Практика на производстве", "Льготы при поступлении в КГТУ"],
  },
  {
    id: 7,
    name: "Колледж Международного Университета Кыргызстана (МУК)",
    shortName: "Колледж МУК",
    logo: "https://images.unsplash.com/photo-1607013251379-e6eecfffe234?auto=format&fit=crop&q=80&w=400",
    image:
      "https://images.unsplash.com/photo-1498243691581-b145c3f54a5a?auto=format&fit=crop&q=80&w=1000",
    city: "Бишкек",
    address: "пр. Чуй, 255",
    landmark: "центр города, рядом с ЦУМ «Айчурек»",
    directions: ["Юриспруденция", "Экономика", "Языки", "IT / Программирование"],
    priceKgs: 65000,
    priceUsd: 720,
    duration: "2 года 10 месяцев",
    baseGrade: ["9 класс", "11 класс"],
    form: "Очная",
    website: "https://iuk.kg",
    description:
      "Колледж при Международном Университете Кыргызстана с сильной языковой и юридической подготовкой.",
    requirements: [
      "Аттестат об окончании 9 или 11 класса",
      "Тестирование по профильным предметам",
      "Собеседование",
    ],
    features: ["Языковые программы", "Юридическая практика", "Переход в бакалавриат МУК"],
  },
  {
    id: 8,
    name: "Колледж дизайна и технологий БГУ",
    shortName: "Колледж БГУ",
    logo: "https://images.unsplash.com/photo-1503676260728-1c00da094a0b?auto=format&fit=crop&q=80&w=400",
    image:
      "https://images.unsplash.com/photo-1524178232363-1fb2b075b655?auto=format&fit=crop&q=80&w=1000",
    city: "Бишкек",
    address: "ул. Ч. Айтматова, 27",
    landmark: "рядом с Бишкекским государственным университетом",
    directions: ["Дизайн", "Языки", "Экономика"],
    priceKgs: 58000,
    priceUsd: 640,
    duration: "2 года 10 месяцев",
    baseGrade: ["9 класс", "11 класс"],
    form: "Очная",
    website: "https://bhu.kg",
    description:
      "Колледж при Бишкекском государственном университете с акцентом на дизайн, декоративно-прикладное искусство и языки.",
    requirements: [
      "Аттестат об окончании 9 или 11 класса",
      "Творческий экзамен (рисунок / композиция)",
      "Собеседование",
    ],
    features: ["Творческие мастерские", "Выставки студентов", "Портфолио к выпуску"],
  },
  {
    id: 9,
    name: "Медицинский колледж «Максат»",
    shortName: "МК «Максат»",
    logo: "https://images.unsplash.com/photo-1584982751601-97dcc096659c?auto=format&fit=crop&q=80&w=400",
    image:
      "https://images.unsplash.com/photo-1538108149393-fbbd81895907?auto=format&fit=crop&q=80&w=1000",
    city: "Бишкек",
    address: "ул. Байтик Баатыра, 36",
    landmark: "южная часть города, мкр. Джал",
    directions: ["Медицина"],
    priceKgs: 52000,
    priceUsd: 580,
    duration: "2 года 10 месяцев",
    baseGrade: ["9 класс", "11 класс"],
    form: "Очная",
    website: "https://maksat.edu.kg",
    description:
      "Частный медицинский колледж, готовящий медицинских сестёр, фельдшеров и фармацевтов с современным подходом к обучению.",
    requirements: [
      "Аттестат об окончании 9 или 11 класса",
      "Тестирование по биологии",
      "Медицинская справка",
    ],
    features: ["Симуляционные классы", "Практика в частных клиниках", "Гибкий график"],
  },
  {
    id: 10,
    name: "IT-Академия «Кодоград» (Coding Bootcamp College)",
    shortName: "Кодоград",
    logo: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&q=80&w=400",
    image:
      "https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?auto=format&fit=crop&q=80&w=1000",
    city: "Бишкек",
    address: "ул. Ибраимова, 115",
    landmark: "бизнес-центр «Виктори», центр города",
    directions: ["IT / Программирование", "Дизайн"],
    priceKgs: 120000,
    priceUsd: 1330,
    duration: "2 года",
    baseGrade: ["9 класс", "11 класс"],
    form: "Дистанционная",
    website: "https://codograd.kg",
    description:
      "Современная IT-академия с практико-ориентированным обучением веб-разработке, мобильной разработке и UX/UI дизайну.",
    requirements: [
      "Аттестат об окончании 9 или 11 класса",
      "Онлайн-тест на логику",
      "Вводное собеседование",
    ],
    features: ["Онлайн-формат", "Проекты в портфолио", "Наставники из индустрии"],
  },
  {
    id: 11,
    name: "Экономико-правовой колледж «Юрист»",
    shortName: "Колледж «Юрист»",
    logo: "https://images.unsplash.com/photo-1589829545856-d10d557cf95f?auto=format&fit=crop&q=80&w=400",
    image:
      "https://images.unsplash.com/photo-1521587760476-6c12a4b040da?auto=format&fit=crop&q=80&w=1000",
    city: "Бишкек",
    address: "ул. Токтогула, 125",
    landmark: "центр, рядом с Верховным судом",
    directions: ["Юриспруденция", "Экономика"],
    priceKgs: 46000,
    priceUsd: 510,
    duration: "1 год 10 месяцев",
    baseGrade: ["9 класс", "11 класс"],
    form: "Вечерняя",
    website: "https://urist-college.kg",
    description:
      "Колледж, специализирующийся на подготовке юристов и специалистов права с возможностью вечернего обучения.",
    requirements: [
      "Аттестат об окончании 9 или 11 класса",
      "Конкурс аттестатов",
      "Собеседование по обществознанию",
    ],
    features: ["Вечернее обучение", "Практика в судах", "Совмещение с работой"],
  },
  {
    id: 12,
    name: "Колледж иностранных языков «Lingua»",
    shortName: "Lingua College",
    logo: "https://images.unsplash.com/photo-1543165796-5426273eaab3?auto=format&fit=crop&q=80&w=400",
    image:
      "https://images.unsplash.com/photo-1434030216411-0b793f4b4173?auto=format&fit=crop&q=80&w=1000",
    city: "Бишкек",
    address: "ул. Московская, 190",
    landmark: "рядом с парком Панфилова, центр",
    directions: ["Языки", "Дизайн", "Экономика"],
    priceKgs: 70000,
    priceUsd: 780,
    duration: "2 года 10 месяцев",
    baseGrade: ["9 класс", "11 класс"],
    form: "Очная",
    website: "https://lingua.kg",
    description:
      "Колледж с углублённым изучением английского, китайского и турецкого языков, а также подготовкой переводчиков.",
    requirements: [
      "Аттестат об окончании 9 или 11 класса",
      "Тест по иностранному языку",
      "Устное собеседование",
    ],
    features: ["3 иностранных языка", "Обмен и стажировки", "Подготовка к IELTS / HSK"],
  },
]
