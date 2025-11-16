import { Navbar } from "@/components/site/navbar"
import { Footer } from "@/components/site/footer"
import { Services } from "@/components/site/services"

export default function ServicesPage() {
  return (
    <main>
      <Navbar />
      <section className="bg-card">
        <div className="mx-auto max-w-6xl px-4 py-10">
          <h1 className="text-3xl font-semibold tracking-tight">Services</h1>
          <p className="mt-1 text-muted-foreground">
            Laptop Repair, CCTV Repair, Computer Servicing, Hardware Replacement
          </p>
        </div>
      </section>
      <Services />
      <Footer />
    </main>
  )
}
