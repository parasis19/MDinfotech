"use client"

import { motion } from "framer-motion"

const testimonials = [
  {
    name: "Rohit S.",
    text: "Great prices and quick service. My desktop runs like new!",
    stars: 5,
  },
  {
    name: "Asha P.",
    text: "They helped me choose the right AIO. Smooth buying experience.",
    stars: 5,
  },
  {
    name: "Manish K.",
    text: "Fast CCTV repair and professional staff. Highly recommended.",
    stars: 4,
  },
]

function Stars({ count }: { count: number }) {
  return (
    <div className="flex items-center gap-1 text-primary" aria-label={`${count} out of 5 stars`}>
      {Array.from({ length: 5 }).map((_, i) => (
        <svg
          key={i}
          className={`h-4 w-4 ${i < count ? "fill-current" : "fill-transparent stroke-current"}`}
          viewBox="0 0 24 24"
          aria-hidden="true"
        >
          <path d="M12 17.27L18.18 21l-1.64-7.03L22 9.239l-7.19-.617L12 2 9.19 8.622 2 9.239l5.46 4.73L5.82 21 12 17.27z" />
        </svg>
      ))}
    </div>
  )
}

export function Testimonials() {
  return (
    <section className="bg-muted/40">
      <div className="mx-auto max-w-6xl px-4 py-16">
        <h2 className="text-2xl font-semibold tracking-tight md:text-3xl">What Customers Say</h2>
        <p className="mt-1 text-muted-foreground">Real feedback from our clients.</p>

        <div className="mt-8 grid gap-6 md:grid-cols-3">
          {testimonials.map((t, i) => (
            <motion.div
              key={t.name}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.4, delay: i * 0.05 }}
              className="rounded-lg border p-4"
            >
              <Stars count={t.stars} />
              <p className="mt-2 text-pretty text-muted-foreground">{`"${t.text}"`}</p>
              <div className="mt-3 font-medium">{t.name}</div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
