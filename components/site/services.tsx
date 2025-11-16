"use client"

import { motion } from "framer-motion"
import { Card, CardContent } from "@/components/ui/card"

const services = [
  {
    title: "Laptop Repair",
    desc: "Screen, keyboard, battery, and performance fixes.",
    query: "laptop%20repair%20bench",
  },
  {
    title: "CCTV Repair",
    desc: "Camera diagnostics, wiring, and DVR servicing.",
    query: "cctv%20service%20technician",
  },
  {
    title: "Computer Servicing",
    desc: "Full system cleanup and optimization.",
    query: "computer%20service%20workshop",
  },
  {
    title: "Hardware Replacement",
    desc: "RAM, SSD, motherboard and component upgrades.",
    query: "computer%20hardware%20upgrade",
  },
]

export function Services() {
  return (
    <section className="bg-muted/40">
      <div className="mx-auto max-w-6xl px-4 py-16">
        <h2 className="text-2xl font-semibold tracking-tight md:text-3xl">Services</h2>
        <p className="mt-1 text-muted-foreground">Expert support for your devices and security systems.</p>

        <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {services.map((s, i) => (
            <motion.div
              key={s.title}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.4, delay: i * 0.05 }}
            >
              <Card className="h-full overflow-hidden">
                <img
                  src={`/placeholder.svg?height=160&width=320&query=${s.query}`}
                  alt={`${s.title} illustration`}
                  className="h-40 w-full object-cover"
                />
                <CardContent className="p-4">
                  <h3 className="font-semibold">{s.title}</h3>
                  <p className="mt-1 text-sm text-muted-foreground">{s.desc}</p>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
