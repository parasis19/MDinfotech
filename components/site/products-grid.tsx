"use client"

import { motion } from "framer-motion"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { formatWhatsAppUrl } from "@/lib/whatsapp"

type Product = {
  id: number
  name: string
  description: string
  price: string
  image: string
}

export function ProductsGrid({ products, phone }: { products: Product[]; phone: string }) {
  return (
    <section className="mx-auto max-w-6xl px-4 py-16">
      <div className="mb-8 flex items-end justify-between">
        <div>
          <h2 className="text-2xl font-semibold tracking-tight md:text-3xl">Featured Products</h2>
          <p className="mt-1 text-muted-foreground">Reliable desktops and accessories at great prices.</p>
        </div>
      </div>
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {products.map((p, idx) => (
          <motion.div
            key={p.id}
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45, delay: idx * 0.05 }}
          >
            <Card className="h-full overflow-hidden">
              <CardHeader className="p-0">
                <div className="relative aspect-[4/3] w-full overflow-hidden">
                  <img
                    src={p.image || "/placeholder.svg?height=300&width=400&query=desktop%20computer"}
                    alt={p.name}
                    className="h-full w-full object-cover"
                  />
                </div>
              </CardHeader>
              <CardContent className="space-y-2 p-4">
                <CardTitle className="text-base md:text-lg">{p.name}</CardTitle>
                <CardDescription className="text-sm">{p.description}</CardDescription>
                <div className="pt-1 font-semibold text-primary">{p.price}</div>
              </CardContent>
              <CardFooter className="p-4 pt-0">
                <Button asChild className="w-full">
                  <a
                    href={formatWhatsAppUrl({
                      phone,
                      productName: p.name,
                      price: p.price,
                    })}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Buy on WhatsApp
                  </a>
                </Button>
              </CardFooter>
            </Card>
          </motion.div>
        ))}
      </div>
    </section>
  )
}
