"use client"

import { useState } from "react"
import { Building2 } from "lucide-react"

function initials(name: string) {
  return name
    .replace(/[«»()"]/g, "")
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((w) => w[0]?.toUpperCase())
    .join("")
}

type Props = {
  src: string
  alt: string
  name: string
  className?: string
  variant?: "banner" | "logo"
}

export function CollegeImage({ src, alt, name, className = "", variant = "banner" }: Props) {
  const [errored, setErrored] = useState(false)

  if (errored) {
    return (
      <div
        className={`flex items-center justify-center bg-gradient-to-br from-primary to-brand-strong text-primary-foreground ${className}`}
        aria-label={alt}
        role="img"
      >
        {variant === "logo" ? (
          <span className="font-heading text-lg font-bold">{initials(name)}</span>
        ) : (
          <div className="flex flex-col items-center gap-2 opacity-90">
            <Building2 className="h-10 w-10" aria-hidden="true" />
            <span className="font-heading text-base font-semibold">{initials(name)}</span>
          </div>
        )}
      </div>
    )
  }

  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={src || "/placeholder.svg"}
      alt={alt}
      crossOrigin="anonymous"
      loading="lazy"
      onError={() => setErrored(true)}
      className={`object-cover ${className}`}
    />
  )
}
