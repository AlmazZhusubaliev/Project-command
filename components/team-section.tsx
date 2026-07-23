import { Target, Heart, Code2, Palette } from "lucide-react"

const team = [
  {
    name: "Алмаз Жусубалиев",
    role: "Frontend Developer",
    photo: "/team/developer.jpeg",
    icon: Code2,
    description:
      "Разработка интерфейса на React и архитектура проекта. Отвечает за скорость, доступность и удобство сервиса.",
  },
  {
    name: "Марсел Калыбеков",
    role: "Frontend Developer",
    photo: "/team/creator.jpg",
    icon: Palette,
    description:
      "Проектирование интерфейса, анализ колледжей Бишкека и профориентационная методология теста.",
  },
]

export function TeamSection() {
  return (
    <section id="about" className="scroll-mt-16 py-16">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        {/* Mission */}
        <div className="mx-auto max-w-2xl text-center">
          <span className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-4 py-1.5 text-sm font-medium text-primary">
            <Target className="h-4 w-4" aria-hidden="true" />
            О проекте
          </span>
          <h2 className="mt-5 text-balance font-heading text-2xl font-bold text-foreground sm:text-3xl">
            Помогаем школьникам Бишкека осознанно выбрать профессию
          </h2>
          <p className="mt-4 text-pretty leading-relaxed text-muted-foreground">
            EduChoice Bishkek — это некоммерческий образовательный проект. Наша миссия — собрать все
            колледжи города в одном удобном каталоге и дать абитуриентам понятные инструменты:
            прозрачные цены, честные требования и профориентационный тест, чтобы выбор был
            осознанным, а не случайным.
          </p>
        </div>

        <div className="mx-auto mt-8 grid max-w-2xl gap-4 sm:grid-cols-2">
          <div className="flex items-start gap-3 rounded-2xl border border-border bg-card p-5 shadow-sm">
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-accent text-primary">
              <Target className="h-5 w-5" aria-hidden="true" />
            </span>
            <div>
              <h3 className="font-heading text-sm font-bold text-foreground">Прозрачность</h3>
              <p className="mt-1 text-sm text-muted-foreground">
                Актуальные цены и требования без скрытых условий.
              </p>
            </div>
          </div>
          <div className="flex items-start gap-3 rounded-2xl border border-border bg-card p-5 shadow-sm">
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-success/15 text-success">
              <Heart className="h-5 w-5" aria-hidden="true" />
            </span>
            <div>
              <h3 className="font-heading text-sm font-bold text-foreground">Забота о выборе</h3>
              <p className="mt-1 text-sm text-muted-foreground">
                Помогаем найти направление по душе, а не по стереотипам.
              </p>
            </div>
          </div>
        </div>

        {/* Team */}
        <div className="mt-14">
          <h3 className="text-center font-heading text-xl font-bold text-foreground sm:text-2xl">
            Наша команда
          </h3>
          <div className="mx-auto mt-8 grid max-w-3xl gap-6 sm:grid-cols-2">
            {team.map((m) => (
              <div
                key={m.name}
                className="flex flex-col items-center rounded-2xl border border-border bg-card p-6 text-center shadow-sm transition-all hover:-translate-y-1 hover:shadow-md"
              >
                <img
                  src={m.photo || "/placeholder.svg"}
                  alt={`Фото — ${m.name}, ${m.role}`}
                  className="h-24 w-24 rounded-2xl object-cover"
                />
                <h4 className="mt-4 font-heading text-lg font-bold text-foreground">{m.name}</h4>
                <p className="mt-1 inline-flex items-center gap-1.5 text-sm font-semibold text-primary">
                  <m.icon className="h-4 w-4" aria-hidden="true" />
                  {m.role}
                </p>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                  {m.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
