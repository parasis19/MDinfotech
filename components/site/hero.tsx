"use client"

import { Button } from "@/components/ui/button"
import { motion } from "framer-motion"
import { site } from "@/data/site"

export function Hero() {
  return (
    <section id="home" className="w-full bg-hero-gradient theme-hero">
      <div className="mx-auto max-w-6xl px-4 py-16 md:py-24">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.5 }}
            className="flex flex-col justify-center"
          >
            <h1 className="text-balance text-3xl font-bold tracking-tight md:text-5xl">{site.tagline}</h1>
            <p className="mt-3 text-pretty text-muted-foreground md:text-lg">
              Laptop & Computer Dealers in Vashi, Navi Mumbai. Sales, services, and expert support for your tech needs.
            </p>
            <div className="mt-6 flex flex-wrap items-center gap-3">
              <Button asChild>
                <a href="/products">View Products</a>
              </Button>
              <Button variant="secondary" asChild>
                <a href={`tel:${site.phoneDisplay}`}>Call Now</a>
              </Button>
            </div>
            <div className="mt-4 text-sm text-muted-foreground">
              <p>{site.address}</p>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="relative aspect-[16/11] w-full overflow-hidden rounded-lg border"
          >
            <img
              src="/placeholder.svg?height=480&width=720"
              alt="MD Infotech storefront and tech products display"
              className="h-full w-full object-cover"
            />
          </motion.div>
        </div>
      </div>
    </section>
  )
}
