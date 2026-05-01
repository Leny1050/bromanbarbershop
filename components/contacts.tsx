import { MapPin, Phone, Clock, Instagram } from "lucide-react"
import { CONTACTS, TEXTS } from "@/lib/content"

export function Contacts() {
  return (
    <section className="mx-auto max-w-xl px-6 pb-10">
      <div className="border border-border bg-card p-6">
        <h2 className="mb-5 font-display text-lg font-bold uppercase tracking-[0.2em] text-foreground">
          {TEXTS.contactsTitle}
        </h2>

        <ul className="space-y-4 text-sm">
          <li className="flex items-start gap-3">
            <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-primary" aria-hidden="true" />
            <span className="text-muted-foreground">{CONTACTS.address}</span>
          </li>

          <li className="flex items-start gap-3">
            <Phone className="mt-0.5 h-4 w-4 shrink-0 text-primary" aria-hidden="true" />
            <a
              href={CONTACTS.phone.href}
              className="text-muted-foreground transition-colors hover:text-primary"
            >
              {CONTACTS.phone.display}
            </a>
          </li>

          <li className="flex items-start gap-3">
            <Clock className="mt-0.5 h-4 w-4 shrink-0 text-primary" aria-hidden="true" />
            <div className="text-muted-foreground">
              {CONTACTS.hours.map((h, i) => (
                <div key={i}>
                  <span className="text-foreground">{h.days}:</span> {h.time}
                </div>
              ))}
            </div>
          </li>

          <li className="flex items-start gap-3">
            <Instagram className="mt-0.5 h-4 w-4 shrink-0 text-primary" aria-hidden="true" />
            <a
              href={CONTACTS.instagram.url}
              target="_blank"
              rel="noopener noreferrer"
              className="text-muted-foreground transition-colors hover:text-primary"
            >
              {CONTACTS.instagram.handle}
            </a>
          </li>
        </ul>
      </div>
    </section>
  )
}
