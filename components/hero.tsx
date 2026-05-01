import Image from "next/image"
import { BUSINESS, TEXTS } from "@/lib/content"
import { BookingButton } from "./booking-button"

export function Hero() {
  return (
    <section className="relative isolate overflow-hidden">
      <div className="absolute inset-0 -z-10">
        <Image
          src="/interior-hero.jpg"
          alt=""
          fill
          priority
          className="object-cover opacity-30"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-background/70 via-background/85 to-background" />
      </div>

      <div className="mx-auto flex max-w-xl flex-col items-center px-6 pt-16 pb-12 text-center sm:pt-24">
        <div className="relative h-32 w-32 sm:h-40 sm:w-40">
          <Image
            src="/broman-logo.jpg"
            alt={BUSINESS.name}
            fill
            className="rounded-full object-cover ring-1 ring-primary/40"
            priority
          />
        </div>

        <h1 className="mt-6 font-display text-4xl font-bold uppercase tracking-[0.15em] text-foreground sm:text-5xl">
          Broman
          <span className="block text-primary">Barbershop</span>
        </h1>

        <p className="mt-3 font-display text-xs uppercase tracking-[0.3em] text-muted-foreground">
          {TEXTS.taglineRo} · {TEXTS.taglineRu}
        </p>

        <p className="mt-5 max-w-sm text-pretty font-sans text-sm leading-relaxed text-muted-foreground sm:text-base">
          {TEXTS.about}
        </p>

        <BookingButton className="mt-8 max-w-sm" />

        <p className="mt-3 text-xs uppercase tracking-[0.2em] text-muted-foreground">
          {TEXTS.bookingNote}
        </p>
      </div>
    </section>
  )
}
