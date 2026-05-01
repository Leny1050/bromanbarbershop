import { BUSINESS, TEXTS } from "@/lib/content"
import { BookingButton } from "./booking-button"

export function FooterCta() {
  const year = new Date().getFullYear()

  // Подставляем год, название и город в шаблон копирайта из content.ts
  const copyright = TEXTS.copyrightTemplate
    .replace("{year}", String(year))
    .replace("{name}", BUSINESS.name)
    .replace("{city}", BUSINESS.city)

  return (
    <section className="mx-auto max-w-xl px-6 pb-16">
      <BookingButton />

      <p className="mt-6 text-center font-display text-[10px] uppercase tracking-[0.3em] text-muted-foreground">
        {copyright}
      </p>
    </section>
  )
}
