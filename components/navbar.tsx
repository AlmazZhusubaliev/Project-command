"use client"

import { useState } from "react"
import { GraduationCap, Menu, X, Sparkles } from "lucide-react"

type Props = {
  onOpenQuiz: () => void
}

const links = [
  { label: "Главная", id: "home" },
  { label: "Каталог", id: "catalog" },
  { label: "О проекте", id: "about" },
]

export function Navbar({ onOpenQuiz }: Props) {
  const [open, setOpen] = useState(false)

  const scrollTo = (id: string) => {
    setOpen(false)
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" })
  }

  return (
    <header className="sticky top-0 z-40 border-b border-border bg-background/80 backdrop-blur-md">
      <nav className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-4 sm:px-6">
        <button
          onClick={() => scrollTo("home")}
          className="flex items-center gap-2 font-heading text-lg font-bold text-foreground"
        >
          <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-primary text-primary-foreground">
            <GraduationCap className="h-5 w-5" aria-hidden="true" />
          </span>
          EduChoice
          <span className="text-primary">Bishkek</span>
        </button>

        <div className="hidden items-center gap-1 md:flex">
          {links.map((l) => (
            <button
              key={l.id}
              onClick={() => scrollTo(l.id)}
              className="rounded-lg px-3 py-2 text-sm font-medium text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
            >
              {l.label}
            </button>
          ))}
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={onOpenQuiz}
            className="hidden items-center gap-2 rounded-xl bg-success px-4 py-2.5 text-sm font-semibold text-success-foreground shadow-sm transition-all hover:brightness-95 sm:inline-flex"
          >
            <Sparkles className="h-4 w-4" aria-hidden="true" />
            Пройти тест
          </button>
          <button
            className="flex h-10 w-10 items-center justify-center rounded-lg text-foreground md:hidden"
            aria-label={open ? "Закрыть меню" : "Открыть меню"}
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </nav>

      {open && (
        <div className="border-t border-border bg-background px-4 py-3 md:hidden">
          <div className="flex flex-col gap-1">
            {links.map((l) => (
              <button
                key={l.id}
                onClick={() => scrollTo(l.id)}
                className="rounded-lg px-3 py-2.5 text-left text-sm font-medium text-foreground transition-colors hover:bg-muted"
              >
                {l.label}
              </button>
            ))}
            <button
              onClick={() => {
                setOpen(false)
                onOpenQuiz()
              }}
              className="mt-1 inline-flex items-center gap-2 rounded-xl bg-success px-4 py-2.5 text-sm font-semibold text-success-foreground"
            >
              <Sparkles className="h-4 w-4" aria-hidden="true" />
              Пройти тест на профессию
            </button>
          </div>
        </div>
      )}
    </header>
  )
}
