import { Navbar } from "@/components/site/navbar"
import { Footer } from "@/components/site/footer"
import { ProductsGrid } from "@/components/site/products-grid"
import { products } from "@/data/products"
import { site } from "@/data/site"

export default function ProductsPage() {
  return (
    <main>
      <Navbar />
      <section className="bg-card">
        <div className="mx-auto max-w-6xl px-4 py-10">
          <h1 className="text-3xl font-semibold tracking-tight">Products</h1>
          <p className="mt-1 text-muted-foreground">Reliable desktops and accessories at great prices.</p>
        </div>
      </section>
      <ProductsGrid products={products} phone={site.whatsAppNumber} />
      <Footer />
    </main>
  )
}
