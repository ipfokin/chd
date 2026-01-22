import { Header } from "@/components/landing/Header"
import { Hero } from "@/components/landing/Hero"
import { Services } from "@/components/landing/Services"
import { WhyChooseMe } from "@/components/landing/WhyChooseMe"
import { Statistics } from "@/components/landing/Statistics"
import { Promo } from "@/components/landing/Promo"
import { Portfolio } from "@/components/landing/Portfolio"
import { Testimonials } from "@/components/landing/Testimonials"
import { Footer } from "@/components/landing/Footer"

export default function Home() {
  return (
    <main className="min-h-screen">
      <Header />
      <Hero />
      <Services />
      <WhyChooseMe />
      <Statistics />
      <Promo />
      <Portfolio />
      <Testimonials />
      <Footer />
    </main>
  )
}
