"use client"

import { Button } from "@/components/ui/button"
import { site } from "@/data/site"

const mapSrc = `https://www.google.com/maps?q=${encodeURIComponent(
  "Shop No 159, B-Wing, Ground Floor, Near Vashi Plaza, Sector 17, Vashi, Navi Mumbai – 400703",
)}&output=embed`

export function Contact() {
  return (
    <section className="mx-auto max-w-6xl px-4 py-16">
      <h2 className="text-2xl font-semibold tracking-tight md:text-3xl">Contact</h2>
      <p className="mt-1 text-muted-foreground">Reach us for product info, repairs, or service requests.</p>

      <div className="mt-8 grid gap-8 md:grid-cols-2">
        <div className="space-y-3">
          <div>
            <div className="text-sm text-muted-foreground">Address</div>
            <div>{site.address}</div>
          </div>
          <div>
            <div className="text-sm text-muted-foreground">Phone</div>
            <a className="text-primary underline-offset-4 hover:underline" href={`tel:${site.phoneDisplay}`}>
              {site.phoneDisplay}
            </a>
          </div>
          <div className="flex gap-3 pt-2">
            <Button asChild>
              <a href={`https://wa.me/${site.whatsAppNumber}`} target="_blank" rel="noopener noreferrer">
                WhatsApp Us
              </a>
            </Button>
            <Button variant="secondary" asChild>
              <a href={`https://instagram.com/${site.instagram}`} target="_blank" rel="noopener noreferrer">
                Instagram
              </a>
            </Button>
          </div>
        </div>

        <div className="overflow-hidden rounded-lg border">
          <iframe
            title="MD Infotech on Google Maps"
            src={mapSrc}
            className="h-[300px] w-full md:h-[360px]"
            loading="lazy"
          />
        </div>
      </div>
    </section>
  )
}
