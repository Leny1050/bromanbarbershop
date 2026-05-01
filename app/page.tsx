import { Hero } from "@/components/hero"
import { PriceList } from "@/components/price-list"
import { Contacts } from "@/components/contacts"
import { FooterCta } from "@/components/footer-cta"

export default function Page() {
  return (
    <main className="min-h-screen bg-background text-foreground">
      <Hero />
      <PriceList />
      <Contacts />
      <FooterCta />
    </main>
  )
}
