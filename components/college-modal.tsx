"use client"

import {
  MapPin,
  Clock,
  GraduationCap,
  ExternalLink,
  CheckCircle2,
  Compass,
  Wallet,
} from "lucide-react"
import type { College } from "@/lib/colleges"
import { Modal } from "./modal"
import { CollegeImage } from "./college-image"

type Props = {
  college: College | null
  onClose: () => void
}

export function CollegeModal({ college, onClose }: Props) {
  return (
    <Modal open={Boolean(college)} onClose={onClose} labelledBy="college-title">
      {college && (
        <div>
          <div className="relative h-48 w-full overflow-hidden rounded-t-2xl sm:h-56">
            <CollegeImage
              src={college.image}
              alt={`Кампус колледжа ${college.shortName}`}
              name={college.shortName}
              className="h-full w-full"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-foreground/70 to-transparent" />
            <div className="absolute bottom-4 left-5 right-5">
              <span className="rounded-lg bg-success px-2.5 py-1 text-xs font-semibold text-success-foreground">
                {college.form}
              </span>
              <h2
                id="college-title"
                className="mt-2 text-balance font-heading text-xl font-bold leading-tight text-white sm:text-2xl"
              >
                {college.name}
              </h2>
            </div>
          </div>

          <div className="max-h-[calc(100vh-20rem)] overflow-y-auto p-5 sm:p-6">
            <p className="text-sm leading-relaxed text-muted-foreground">
              {college.description}
            </p>

            {/* Key facts */}
            <div className="mt-5 grid gap-3 sm:grid-cols-2">
              <div className="flex items-center gap-3 rounded-xl border border-border bg-secondary/50 p-3">
                <Wallet className="h-5 w-5 shrink-0 text-primary" aria-hidden="true" />
                <div>
                  <p className="text-xs text-muted-foreground">Стоимость в год</p>
                  <p className="font-heading text-sm font-bold text-foreground">
                    {college.priceKgs.toLocaleString("ru-RU")} с · ${college.priceUsd}
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-3 rounded-xl border border-border bg-secondary/50 p-3">
                <Clock className="h-5 w-5 shrink-0 text-primary" aria-hidden="true" />
                <div>
                  <p className="text-xs text-muted-foreground">Срок обучения</p>
                  <p className="font-heading text-sm font-bold text-foreground">{college.duration}</p>
                </div>
              </div>
              <div className="flex items-center gap-3 rounded-xl border border-border bg-secondary/50 p-3">
                <GraduationCap className="h-5 w-5 shrink-0 text-primary" aria-hidden="true" />
                <div>
                  <p className="text-xs text-muted-foreground">База поступления</p>
                  <p className="font-heading text-sm font-bold text-foreground">
                    {college.baseGrade.join(" · ")}
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-3 rounded-xl border border-border bg-secondary/50 p-3">
                <Compass className="h-5 w-5 shrink-0 text-primary" aria-hidden="true" />
                <div>
                  <p className="text-xs text-muted-foreground">Ориентир</p>
                  <p className="text-sm font-semibold text-foreground">{college.landmark}</p>
                </div>
              </div>
            </div>

            {/* Directions */}
            <div className="mt-6">
              <h3 className="font-heading text-sm font-bold text-foreground">Направления обучения</h3>
              <div className="mt-2 flex flex-wrap gap-2">
                {college.directions.map((d) => (
                  <span
                    key={d}
                    className="rounded-lg bg-accent px-3 py-1 text-xs font-medium text-accent-foreground"
                  >
                    {d}
                  </span>
                ))}
              </div>
            </div>

            {/* Requirements */}
            <div className="mt-6">
              <h3 className="font-heading text-sm font-bold text-foreground">
                Вступительные требования
              </h3>
              <ul className="mt-2 space-y-2">
                {college.requirements.map((r) => (
                  <li key={r} className="flex items-start gap-2 text-sm text-muted-foreground">
                    <CheckCircle2
                      className="mt-0.5 h-4 w-4 shrink-0 text-success"
                      aria-hidden="true"
                    />
                    {r}
                  </li>
                ))}
              </ul>
            </div>

            {/* Address */}
            <div className="mt-6 rounded-xl border border-border bg-secondary/50 p-4">
              <p className="flex items-start gap-2 text-sm text-foreground">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-primary" aria-hidden="true" />
                <span>
                  <span className="font-semibold">{college.city}</span>, {college.address}
                  <span className="mt-0.5 block text-xs text-muted-foreground">
                    {college.landmark}
                  </span>
                </span>
              </p>
            </div>

            <a
              href={college.website}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-primary px-5 py-3 text-sm font-semibold text-primary-foreground transition-colors hover:bg-brand-strong"
            >
              Перейти на официальный сайт
              <ExternalLink className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>
        </div>
      )}
    </Modal>
  )
}
