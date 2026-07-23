"use client"

import { DIRECTION_CATEGORIES, FORMS, BASE_GRADES } from "@/lib/colleges"
import { RotateCcw } from "lucide-react"

export type Filters = {
  directions: string[]
  forms: string[]
  grades: string[]
  maxPrice: number
}

type Props = {
  filters: Filters
  priceMin: number
  priceMax: number
  onToggle: (key: "directions" | "forms" | "grades", value: string) => void
  onPriceChange: (value: number) => void
  onReset: () => void
}

function CheckRow({
  checked,
  label,
  onChange,
}: {
  checked: boolean
  label: string
  onChange: () => void
}) {
  return (
    <label className="flex cursor-pointer items-center gap-2.5 rounded-lg px-1 py-1.5 text-sm text-foreground transition-colors hover:bg-muted">
      <input
        type="checkbox"
        checked={checked}
        onChange={onChange}
        className="h-4 w-4 shrink-0 rounded border-border text-primary accent-primary focus:ring-2 focus:ring-primary/30"
      />
      <span>{label}</span>
    </label>
  )
}

export function FilterSidebar({
  filters,
  priceMin,
  priceMax,
  onToggle,
  onPriceChange,
  onReset,
}: Props) {
  const approxUsd = Math.round(filters.maxPrice / 90)

  return (
    <aside className="rounded-2xl border border-border bg-card p-5 shadow-sm">
      <div className="flex items-center justify-between">
        <h3 className="font-heading text-base font-bold text-foreground">Фильтры</h3>
        <button
          onClick={onReset}
          className="inline-flex items-center gap-1.5 rounded-lg px-2 py-1 text-xs font-medium text-primary transition-colors hover:bg-accent"
        >
          <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
          Сбросить
        </button>
      </div>

      <div className="mt-5">
        <p className="mb-2 text-xs font-semibold uppercase tracking-wide text-muted-foreground">
          Направление
        </p>
        <div className="flex flex-col">
          {DIRECTION_CATEGORIES.map((d) => (
            <CheckRow
              key={d}
              label={d}
              checked={filters.directions.includes(d)}
              onChange={() => onToggle("directions", d)}
            />
          ))}
        </div>
      </div>

      <div className="mt-5 border-t border-border pt-5">
        <p className="mb-1 text-xs font-semibold uppercase tracking-wide text-muted-foreground">
          Стоимость в год (до)
        </p>
        <p className="mb-3 font-heading text-lg font-bold text-foreground">
          {filters.maxPrice.toLocaleString("ru-RU")} с{" "}
          <span className="text-sm font-medium text-muted-foreground">≈ ${approxUsd}</span>
        </p>
        <input
          type="range"
          min={priceMin}
          max={priceMax}
          step={1000}
          value={filters.maxPrice}
          onChange={(e) => onPriceChange(Number(e.target.value))}
          aria-label="Максимальная стоимость обучения в год"
          className="w-full accent-primary"
        />
        <div className="mt-1 flex justify-between text-[11px] text-muted-foreground">
          <span>{priceMin.toLocaleString("ru-RU")} с</span>
          <span>{priceMax.toLocaleString("ru-RU")} с</span>
        </div>
      </div>

      <div className="mt-5 border-t border-border pt-5">
        <p className="mb-2 text-xs font-semibold uppercase tracking-wide text-muted-foreground">
          Форма обучения
        </p>
        <div className="flex flex-col">
          {FORMS.map((f) => (
            <CheckRow
              key={f}
              label={f}
              checked={filters.forms.includes(f)}
              onChange={() => onToggle("forms", f)}
            />
          ))}
        </div>
      </div>

      <div className="mt-5 border-t border-border pt-5">
        <p className="mb-2 text-xs font-semibold uppercase tracking-wide text-muted-foreground">
          База поступления
        </p>
        <div className="flex flex-col">
          {BASE_GRADES.map((g) => (
            <CheckRow
              key={g}
              label={`После ${g === "9 класс" ? "9-го" : "11-го"} класса`}
              checked={filters.grades.includes(g)}
              onChange={() => onToggle("grades", g)}
            />
          ))}
        </div>
      </div>
    </aside>
  )
}
