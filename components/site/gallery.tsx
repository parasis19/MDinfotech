"use client"

import { motion } from "framer-motion"

const images = [
  { alt: "Storefront", q: "store%20front%20electronics" },
  { alt: "Product wall", q: "computer%20store%20shelves" },
  { alt: "Staff at work", q: "tech%20staff%20working" },
  { alt: "Repairs bench", q: "electronics%20repair%20bench" },
  { alt: "CCTV setup", q: "cctv%20installation" },
  { alt: "Accessories", q: "computer%20accessories" },
]

export function Gallery() {
  return (
    <section className="mx-auto max-w-6xl px-4 py-16">
      <h2 className="text-2xl font-semibold tracking-tight md:text-3xl">Gallery</h2>
      <p className="mt-1 text-muted-foreground">A glimpse into our store, products, and team.</p>

      <div className="mt-8 grid gap-4 sm:grid-cols-2 md:grid-cols-3">
        {images.map((img, i) => (
          <motion.div
            key={img.alt}
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.35, delay: i * 0.05 }}
            className="overflow-hidden rounded-md border"
          >
            <img
              src={`/placeholder.svg?height=240&width=360&query=${img.q}`}
              alt={img.alt}
              className="h-60 w-full object-cover"
            />
          </motion.div>
        ))}
      </div>
    </section>
  )
}
