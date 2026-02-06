import { Header } from "@/components/header"
import { Hero } from "@/components/hero"
import { ThreatLandscape } from "@/components/threat-landscape"
import { DashboardPreview } from "@/components/dashboard-preview"
import { Features } from "@/components/features"
import { Endorsement } from "@/components/endorsement"
import { CtaSection } from "@/components/cta-section"
import { Footer } from "@/components/footer"

export default function Page() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <ThreatLandscape />
        <DashboardPreview />
        <Features />
        <Endorsement />
        <CtaSection />
      </main>
      <Footer />
    </>
  )
}
