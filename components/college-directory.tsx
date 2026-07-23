"use client"

import { useEffect, useMemo, useState } from "react"
import { Search, SlidersHorizontal, SearchX } from "lucide-react"
import type { College } from "@/lib/colleges"
import { CollegeCard } from "./college-card"
import { FilterSidebar, type Filters } from "./filter-sidebar"

type PendingFilter = {
  nonce: number
  search?: string
  directions?: string[]
}

type Props = {
  colleges: College[]
  pending: PendingFilter
  onSelect: (c: College) => void
}

type SortKey = "popular" | "price-asc" | "price-desc"

export function CollegeDirectory({ colleges, pending, onSelect }: Props) {
  const priceMin = useMemo(
    () => Math.min(...colleges.map((c) => c.priceKgs)),
    [colleges],
  )
  const priceMax = useMemo(
    () => Math.max(...colleges.map((c) => c.priceKgs)),
    [colleges],
  )

  const emptyFilters: Filters = {
    directions: [],
    forms: [],
    grades: [],
    maxPrice: priceMax,
  }

  const [filters, setFilters] = useState<Filters>(emptyFilters)
  const [search, setSearch] = useState("")
  const [sort, setSort] = useState<SortKey>("popular")
  const [showFilters, setShowFilters] = useState(false)

  // Синхронизация с внешними действиями (поиск из Hero, результат теста)
  useEffect(() => {
    if (pending.nonce === 0) return
    setFilters({
      directions: pending.directions ?? [],
      forms: [],
      grades: [],
      maxPrice: priceMax,
    })
    setSearch(pending.search ?? "")
    setSort("popular")
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [pending.nonce])

  const toggle = (key: "directions" | "forms" | "grades", value: string) => {
    setFilters((prev) => {
      const set = new Set(prev[key])
      set.has(value) ? set.delete(value) : set.add(value)
      return { ...prev, [key]: Array.from(set) }
    })
  }

  const reset = () => {
    setFilters({ directions: [], forms: [], grades: [], maxPrice: priceMax })
    setSearch("")
    setSort("popular")
  }

  const filtered = useMemo(() => {
    const result = colleges.filter((c) => {
      const q = search.trim().toLowerCase()
      const matchSearch =
        !q ||
        c.name.toLowerCase().includes(q) ||
        c.shortName.toLowerCase().includes(q)
      const matchDir =
        filters.directions.length === 0 ||
        filters.directions.some((d) => c.directions.includes(d))
      const matchForm =
        filters.forms.length === 0 || filters.forms.includes(c.form)
      const matchGrade =
        filters.grades.length === 0 ||
        filters.grades.some((g) => c.baseGrade.includes(g))
      const matchPrice = c.priceKgs <= filters.maxPrice
      return matchSearch && matchDir && matchForm && matchGrade && matchPrice
    })

    if (sort === "price-asc") result.sort((a, b) => a.priceKgs - b.priceKgs)
    else if (sort === "price-desc") result.sort((a, b) => b.priceKgs - a.priceKgs)
    else
      result.sort(
        (a, b) => Number(Boolean(b.popular)) - Number(Boolean(a.popular)),
      )

    return result
  }, [colleges, search, filters, sort])

  return (
    <section id="catalog" className="scroll-mt-16 bg-secondary/60 py-14">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="mb-8 text-center">
          <h2 className="font-heading text-2xl font-bold text-foreground sm:text-3xl">
            Каталог колледжей Бишкека
          </h2>
          <p className="mt-2 text-sm text-muted-foreground">
            Подбери учебное заведение по направлению, цене и форме обучения
          </p>
        </div>

        <div className="grid gap-6 lg:grid-cols-[280px_1fr]">
          {/* Filters */}
          <div className={`${showFilters ? "block" : "hidden"} lg:block`}>
            <div className="lg:sticky lg:top-20">
              <FilterSidebar
                filters={filters}
                priceMin={priceMin}
                priceMax={priceMax}
                onToggle={toggle}
                onPriceChange={(v) => setFilters((p) => ({ ...p, maxPrice: v }))}
                onReset={reset}
              />
            </div>
          </div>

          {/* Results */}
          <div>
            <div className="mb-5 flex flex-col gap-3 sm:flex-row sm:items-center">
              <div className="relative flex-1">
                <Search
                  className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground"
                  aria-hidden="true"
                />
                <input
                  type="search"
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder="Поиск по названию..."
                  aria-label="Поиск в каталоге"
                  className="h-11 w-full rounded-xl border border-border bg-card pl-10 pr-4 text-sm text-foreground shadow-sm outline-none transition-colors placeholder:text-muted-foreground focus:border-primary focus:ring-4 focus:ring-primary/15"
                />
              </div>

              <button
                onClick={() => setShowFilters((v) => !v)}
                className="inline-flex h-11 items-center justify-center gap-2 rounded-xl border border-border bg-card px-4 text-sm font-medium text-foreground shadow-sm lg:hidden"
              >
                <SlidersHorizontal className="h-4 w-4" aria-hidden="true" />
                Фильтры
              </button>

              <select
                value={sort}
                onChange={(e) => setSort(e.target.value as SortKey)}
                aria-label="Сортировка"
                className="h-11 rounded-xl border border-border bg-card px-3 text-sm font-medium text-foreground shadow-sm outline-none focus:border-primary focus:ring-4 focus:ring-primary/15"
              >
                <option value="popular">По популярности</option>
                <option value="price-asc">Сначала дешевле</option>
                <option value="price-desc">Сначала дороже</option>
              </select>
            </div>

            <p className="mb-4 text-sm text-muted-foreground">
              Найдено:{" "}
              <span className="font-semibold text-foreground">{filtered.length}</span>{" "}
              {filtered.length === 1 ? "колледж" : "колледжей"}
            </p>

            {filtered.length > 0 ? (
              <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
                {filtered.map((c) => (
                  <CollegeCard key={c.id} college={c} onSelect={onSelect} />
                ))}
              </div>
            ) : (
              <div className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-border bg-card py-16 text-center">
                <SearchX className="h-10 w-10 text-muted-foreground" aria-hidden="true" />
                <p className="mt-3 font-heading text-lg font-semibold text-foreground">
                  Ничего не найдено
                </p>
                <p className="mt-1 max-w-xs text-sm text-muted-foreground">
                  Попробуйте изменить фильтры или сбросить их, чтобы увидеть больше вариантов.
                </p>
                <button
                  onClick={reset}
                  className="mt-4 rounded-xl bg-primary px-5 py-2.5 text-sm font-semibold text-primary-foreground transition-colors hover:bg-brand-strong"
                >
                  Сбросить фильтры
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}
