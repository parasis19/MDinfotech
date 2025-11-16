import { Navbar } from "@/components/site/navbar"
import { Footer } from "@/components/site/footer"

export default function AboutPage() {
  return (
    <main>
      <Navbar />
      <section className="mx-auto max-w-3xl px-4 py-12 md:py-16">
        <h1 className="text-3xl font-semibold tracking-tight">About M D Infotech</h1>
        <div className="prose prose-neutral mt-4 max-w-none dark:prose-invert">
          <p>
            Established in 2019, M D Infotech serves Vashi, Navi Mumbai with affordable, dependable computers and expert
            technical services. We believe technology should be accessible and hassle-free for everyone.
          </p>
          <h2 className="text-xl font-semibold">Our Values</h2>
          <ul className="list-disc pl-5">
            <li>Genuine parts you can trust</li>
            <li>Quick, transparent repairs</li>
            <li>Fair, upfront pricing</li>
          </ul>
          <p className="mt-2">
            Whether you’re purchasing a computer or booking a repair, our team is here to help you choose the right
            solution and keep your devices running smoothly.
          </p>
        </div>
      </section>
      <Footer />
    </main>
  )
}
