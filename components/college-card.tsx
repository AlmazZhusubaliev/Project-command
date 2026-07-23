"use client"

import { MapPin, Clock, ArrowRight } from "lucide-react"
import type { College } from "@/lib/colleges"
import { CollegeImage } from "./college-image"

type Props = {
  college: College
  onSelect: (c: College) => void
}

export function CollegeCard({ college, onSelect }: Props) {
  return (
    <article className="group flex flex-col overflow-hidden rounded-2xl border border-border bg-card shadow-sm transition-all hover:-translate-y-1 hover:shadow-md">
      <div className="relative h-40 w-full overflow-hidden">
        <CollegeImage
          src={college.image}
          alt={`Кампус колледжа ${college.shortName}`}
          name={college.shortName}
          className="h-full w-full transition-transform duration-300 group-hover:scale-105"
        />
        <span className="absolute left-3 top-3 rounded-lg bg-card/90 px-2.5 py-1 text-xs font-semibold text-foreground shadow-sm backdrop-blur">
          {college.form}
        </span>
      </div>

      <div className="flex flex-1 flex-col p-5">
        <h3 className="font-heading text-base font-bold leading-snug text-foreground">
          {college.shortName}
        </h3>
        <p className="mt-1 line-clamp-1 text-xs text-muted-foreground">{college.name}</p>

        <div className="mt-3 flex flex-wrap gap-1.5">
          {college.directions.slice(0, 3).map((d) => (
            <span
              key={d}
              className="rounded-md bg-accent px-2 py-0.5 text-[11px] font-medium text-accent-foreground"
            >
              {d}
            </span>
          ))}
        </div>

        <div className="mt-4 space-y-1.5 text-sm text-muted-foreground">
          <p className="flex items-center gap-2">
            <MapPin className="h-4 w-4 shrink-0 text-primary" aria-hidden="true" />
            <span className="line-clamp-1">{college.address}</span>
          </p>
          <p className="flex items-center gap-2">
            <Clock className="h-4 w-4 shrink-0 text-primary" aria-hidden="true" />
            {college.duration}
          </p>
        </div>

        <div className="mt-4 flex items-end justify-between gap-2 border-t border-border pt-4">
          <div>
            <p className="whitespace-nowrap font-heading text-lg font-bold text-foreground">
              {college.priceKgs.toLocaleString("ru-RU")} с
            </p>
            <p className="whitespace-nowrap text-xs text-muted-foreground">
              ≈ ${college.priceUsd} / год
            </p>
          </div>
          <button
            onClick={() => onSelect(college)}
            className="inline-flex items-center gap-1.5 rounded-xl bg-primary px-4 py-2.5 text-sm font-semibold text-primary-foreground transition-all hover:bg-brand-strong"
          >
            Подробнее
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>
      </div>
    </article>
  )
}
