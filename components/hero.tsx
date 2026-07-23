"use client"

import { useState } from "react"
import { Search, ArrowRight, Sparkles, MapPin } from "lucide-react"

type Props = {
  onSearch: (q: string) => void
  onOpenCatalog: () => void
  onOpenQuiz: () => void
  collegeCount: number
}

export function Hero({ onSearch, onOpenCatalog, onOpenQuiz, collegeCount }: Props) {
  const [query, setQuery] = useState("")

  const submit = (e: React.FormEvent) => {
    e.preventDefault()
    onSearch(query)
  }

  return (
    <section id="home" className="relative overflow-hidden">
      <div className="mx-auto max-w-6xl px-4 pb-16 pt-14 sm:px-6 sm:pb-20 sm:pt-20">
        <div className="mx-auto max-w-3xl text-center">
          <span className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-4 py-1.5 text-sm font-medium text-primary shadow-sm">
            <MapPin className="h-4 w-4" aria-hidden="true" />
            Все колледжи Бишкека в одном месте
          </span>

          <h1 className="mt-6 text-balance font-heading text-4xl font-extrabold leading-tight text-foreground sm:text-5xl md:text-6xl">
            Найди свой идеальный <span className="text-primary">колледж</span> в Бишкеке
          </h1>

          <p className="mx-auto mt-5 max-w-xl text-pretty text-base leading-relaxed text-muted-foreground sm:text-lg">
            Сервис для абитуриентов 9–11 классов: удобные фильтры, актуальные цены 2026 года и
            профориентационный тест, который подскажет подходящее направление.
          </p>

          <form onSubmit={submit} className="mx-auto mt-8 flex max-w-xl items-center gap-2">
            <div className="relative flex-1">
              <Search
                className="pointer-events-none absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-muted-foreground"
                aria-hidden="true"
              />
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Поиск по названию колледжа..."
                aria-label="Поиск колледжа по названию"
                className="h-12 w-full rounded-xl border border-border bg-card pl-11 pr-4 text-sm text-foreground shadow-sm outline-none transition-colors placeholder:text-muted-foreground focus:border-primary focus:ring-4 focus:ring-primary/15"
              />
            </div>
            <button
              type="submit"
              className="flex h-12 items-center gap-2 rounded-xl bg-primary px-5 text-sm font-semibold text-primary-foreground shadow-sm transition-all hover:bg-brand-strong"
            >
              Найти
            </button>
          </form>

          <div className="mt-6 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <button
              onClick={onOpenCatalog}
              className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground shadow-sm transition-all hover:bg-brand-strong sm:w-auto"
            >
              Перейти к каталогу
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
            <button
              onClick={onOpenQuiz}
              className="inline-flex w-full items-center justify-center gap-2 rounded-xl border border-success bg-success px-6 py-3 text-sm font-semibold text-success-foreground shadow-sm transition-all hover:brightness-95 sm:w-auto"
            >
              <Sparkles className="h-4 w-4" aria-hidden="true" />
              Пройти тест на профессию
            </button>
          </div>

          <p className="mt-6 text-sm text-muted-foreground">
            <span className="font-bold text-foreground">{collegeCount}+</span> колледжей и техникумов
            Бишкека уже в каталоге
          </p>
        </div>
      </div>
    </section>
  )
}
