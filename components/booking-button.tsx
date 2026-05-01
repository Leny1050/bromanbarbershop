import { Scissors } from "lucide-react"
import { BUSINESS, TEXTS } from "@/lib/content"
import { cn } from "@/lib/utils"

type Props = {
  /** Можно переопределить текст кнопки точечно, если нужно */
  label?: string
  className?: string
}

export function BookingButton({ label = TEXTS.bookingButton, className }: Props) {
  return (
    <a
      href={BUSINESS.bookingUrl}
      target="_blank"
      rel="noopener noreferrer"
      className={cn(
        "inline-flex w-full items-center justify-center gap-2 bg-primary px-8 py-4",
        "font-display text-base font-semibold uppercase tracking-[0.2em] text-primary-foreground",
        "transition-all hover:bg-primary/90 hover:shadow-[0_0_40px_oklch(0.78_0.14_75/0.4)]",
        "sm:text-lg",
        className,
      )}
    >
      <Scissors className="h-5 w-5" aria-hidden="true" />
      {label}
    </a>
  )
}
