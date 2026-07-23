"use client"

import type { College } from "@/lib/colleges"
import { CollegeCard } from "./college-card"

type Props = {
  colleges: College[]
  onSelect: (c: College) => void
}

export function PopularColleges({ colleges, onSelect }: Props) {
  const popular = colleges.filter((c) => c.popular).slice(0, 4)

  return (
    <section className="mx-auto max-w-6xl px-4 py-6 sm:px-6">
      <div className="mb-6 flex items-end justify-between gap-4">
        <div>
          <h2 className="font-heading text-2xl font-bold text-foreground sm:text-3xl">
            Популярные колледжи
          </h2>
          <p className="mt-1 text-sm text-muted-foreground">
            Учебные заведения, которые чаще всего выбирают абитуриенты Бишкека
          </p>
        </div>
      </div>

      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {popular.map((c) => (
          <CollegeCard key={c.id} college={c} onSelect={onSelect} />
        ))}
      </div>
    </section>
  )
}
