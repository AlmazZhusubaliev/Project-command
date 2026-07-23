import { SlidersHorizontal, BadgeDollarSign, Sparkles } from "lucide-react"

const features = [
  {
    icon: SlidersHorizontal,
    title: "Удобный поиск",
    text: "Фильтруй колледжи по направлению, стоимости, форме и базе поступления за пару кликов.",
  },
  {
    icon: BadgeDollarSign,
    title: "Актуальные цены 2026",
    text: "Стоимость обучения в сомах и долларах, чтобы ты сразу понимал реальный бюджет.",
  },
  {
    icon: Sparkles,
    title: "Быстрый тест",
    text: "Профориентационный тест за 2 минуты подскажет подходящее направление и колледжи.",
  },
]

export function Features() {
  return (
    <section className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
      <div className="grid gap-5 sm:grid-cols-3">
        {features.map((f) => (
          <div
            key={f.title}
            className="rounded-2xl border border-border bg-card p-6 shadow-sm transition-all hover:-translate-y-1 hover:shadow-md"
          >
            <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-accent text-primary">
              <f.icon className="h-6 w-6" aria-hidden="true" />
            </span>
            <h3 className="mt-4 font-heading text-lg font-bold text-foreground">{f.title}</h3>
            <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{f.text}</p>
          </div>
        ))}
      </div>
    </section>
  )
}
