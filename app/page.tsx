import { Hero } from "@/components/site/hero"
import { Navbar } from "@/components/site/navbar"
import { ProductsGrid } from "@/components/site/products-grid"
import { Services } from "@/components/site/services"
import { Gallery } from "@/components/site/gallery"
import { Testimonials } from "@/components/site/testimonials"
import { Contact } from "@/components/site/contact"
import { Footer } from "@/components/site/footer"
import { products } from "@/data/products"
import { site } from "@/data/site"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"

export default function Page() {
  return (
    <main className="flex flex-col min-h-screen bg-background">
      <Navbar />
      <Hero />

      {/* Previews */}
      <section className="w-full bg-background py-12 md:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            <Card className="overflow-hidden">
              <img
                src="/placeholder.svg?height=180&width=360"
                alt="Products preview"
                className="h-40 w-full object-cover"
              />
              <CardContent className="p-4">
                <h3 className="font-semibold">Products</h3>
                <p className="mt-1 text-sm text-muted-foreground">
                  Browse desktops and accessories at great prices.
                </p>
                <div className="pt-3">
                  <Button asChild>
                    <a href="/products">View Products</a>
                  </Button>
                </div>
              </CardContent>
            </Card>

            <Card className="overflow-hidden">
              <img
                src="/placeholder.svg?height=180&width=360"
                alt="Services preview"
                className="h-40 w-full object-cover"
              />
              <CardContent className="p-4">
                <h3 className="font-semibold">Services</h3>
                <p className="mt-1 text-sm text-muted-foreground">
                  Laptop repair, CCTV repair, servicing, and upgrades.
                </p>
                <div className="pt-3">
                  <Button asChild>
                    <a href="/services">Our Services</a>
                  </Button>
                </div>
              </CardContent>
            </Card>

            <Card className="overflow-hidden">
              <img
                src="/placeholder.svg?height=180&width=360"
                alt="Contact preview"
                className="h-40 w-full object-cover"
              />
              <CardContent className="p-4">
                <h3 className="font-semibold">Contact</h3>
                <p className="mt-1 text-sm text-muted-foreground">{site.address}</p>
                <div className="pt-3 flex flex-wrap gap-2">
                  <Button asChild>
                    <a href="/contact">Get Directions</a>
                  </Button>
                  <Button variant="secondary" asChild>
                    <a href={`tel:${site.phoneDisplay}`}>Call Now</a>
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Product Section */}
      <section id="products" className="scroll-mt-24 bg-background py-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <ProductsGrid products={products} phone={site.whatsAppNumber} />
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="scroll-mt-24 bg-background py-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Services />
        </div>
      </section>

      {/* Gallery Section */}
      <section id="gallery" className="scroll-mt-24 bg-background py-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Gallery />
        </div>
      </section>

      {/* Testimonials Section */}
      <section id="testimonials" className="scroll-mt-24 bg-background py-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Testimonials />
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="scroll-mt-24 bg-background py-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Contact />
        </div>
      </section>

      <Footer />
    </main>
  )
}
