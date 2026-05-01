import { SERVICES, FAMILY, TEXTS, type Service } from "@/lib/content"

function PriceRow({ service, compact = false }: { service: Service; compact?: boolean }) {
  return (
    <li className="flex items-baseline justify-between gap-4 py-3.5">
      <div className="min-w-0">
        <p
          className={
            compact
              ? "font-display text-sm font-semibold uppercase tracking-wide text-foreground"
              : "font-display text-base font-semibold uppercase tracking-wide text-foreground"
          }
        >
          {service.ro}
        </p>
        <p className="mt-0.5 text-xs italic text-muted-foreground">{service.ru}</p>
      </div>
      <div className="flex shrink-0 items-baseline gap-1 font-display">
        <span
          className={
            compact
              ? "text-lg font-bold text-primary tabular-nums"
              : "text-xl font-bold text-primary tabular-nums"
          }
        >
          {service.price}
        </span>
        <span className="text-xs uppercase tracking-wider text-muted-foreground">
          {TEXTS.currency}
        </span>
      </div>
    </li>
  )
}

export function PriceList() {
  return (
    <>
      {/* Заголовок-разделитель */}
      <div className="mx-auto flex max-w-xl items-center gap-4 px-6">
        <div className="h-px flex-1 bg-border" />
        <span className="font-display text-xs uppercase tracking-[0.3em] text-muted-foreground">
          {TEXTS.pricesLabel}
        </span>
        <div className="h-px flex-1 bg-border" />
      </div>

      <section className="mx-auto max-w-xl px-6 py-10">
        <ul className="divide-y divide-border">
          {SERVICES.map((s) => (
            <PriceRow key={s.ro} service={s} />
          ))}
        </ul>

        {/* Семейная скидка */}
        <div className="mt-8 border border-primary/30 bg-card p-5">
          <div className="mb-3 flex items-center gap-2">
            <span className="bg-primary px-2 py-0.5 font-display text-[10px] font-bold uppercase tracking-[0.2em] text-primary-foreground">
              {TEXTS.familyBadge}
            </span>
            <span className="font-display text-xs uppercase tracking-[0.2em] text-muted-foreground">
              {TEXTS.familyLabel}
            </span>
          </div>
          <ul className="divide-y divide-border">
            {FAMILY.map((s) => (
              <PriceRow key={s.ro} service={s} compact />
            ))}
          </ul>
        </div>
      </section>
    </>
  )
}
