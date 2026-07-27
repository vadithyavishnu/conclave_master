import { Navbar } from '../components/Navbar'
import { Hero } from '../components/Hero'
import { DashboardPreview } from '../components/DashboardPreview'
import { Features } from '../components/Features'
import { Footer } from '../components/Footer'

export function LandingPage() {
  return (
    <>
      <Navbar />
      <main className="flex-grow">
        <Hero />
        <DashboardPreview />
        <Features />
      </main>
      <Footer />
    </>
  )
}
