"use client"
import { Navigation } from "@/components/navigation"
import { HeroSection } from "@/components/hero-section"
import { ServicesGrid } from "@/components/services-grid"
import { Button } from "@/components/ui/button"
import { ArrowRight } from "lucide-react"
import { FloatingWhatsapp } from "@/components/floating-whatsapp"
import Link from "next/link"

export default function Home() {

   const handleWhatsApp = () => {
    const message = "Hello SkyEase! I need assistance with my flight or services."
    const whatsappUrl = `https://api.whatsapp.com/send/?phone=2347065904257&text=${encodeURIComponent(message)}`
    window.open(whatsappUrl, "_blank")
  }

  return (
    <main className="min-h-screen">
      <Navigation />
      <HeroSection />
      <ServicesGrid />

      {/* CTA Section */}
      <section className="py-16 md:py-24 bg-primary text-primary-foreground">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">Ready to Experience Seamless Travel?</h2>
          <p className="text-lg opacity-90 mb-8 max-w-2xl mx-auto">
            Join thousands of travelers who have simplified their airport experience with SkyEase
          </p>
          
          <Link href="/signup">
  <Button
    size="lg"
    variant="outline"
    className="
      border-primary-foreground 
      text-primary-foreground
      hover:bg-primary-foreground 
      hover:text-primary 
      bg-transparent
    "
  >
    Create Your Account
    <ArrowRight className="ml-2 h-4 w-4" />
  </Button>
</Link>

        </div>
      </section>

      

      {/* Footer */}
      <footer className="bg-card border-t border-border py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-4 gap-8 mb-8">
            <div>
              <h3 className="font-bold text-foreground mb-4">SkyEase</h3>
              <p className="text-sm text-muted-foreground">Your complete travel companion</p>
            </div>
            <div>
              <h4 className="font-semibold text-foreground mb-3">Product</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li>
                  <Link href="/" className="hover:text-foreground">
                    Features
                  </Link>
                </li>
                <li>
                  <Link href="/" className="hover:text-foreground">
                    Pricing
                  </Link>
                </li>
                <li>
                  <Link href="/" className="hover:text-foreground">
                    Security
                  </Link>
                </li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold text-foreground mb-3">Company</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li>
                  <Link href="/" className="hover:text-foreground">
                    About
                  </Link>
                </li>
                <li>
                  <Link href="/" className="hover:text-foreground">
                    Blog
                  </Link>
                </li>
                <li>
                  <Link href="/" className="hover:text-foreground">
                    Careers
                  </Link>
                </li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold text-foreground mb-3">Legal</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li>
                  <Link href="/" className="hover:text-foreground">
                    Privacy
                  </Link>
                </li>
                <li>
                  <Link href="/" className="hover:text-foreground">
                    Terms
                  </Link>
                </li>
                <li>
                  <Link href="/" className="hover:text-foreground">
                    Contact
                  </Link>
                </li>
              </ul>
            </div>
          </div>
          <div className="border-t border-border pt-8 text-center text-sm text-muted-foreground">
            <p>&copy; 2025 SkyEase. All rights reserved.</p>
          </div>
        </div>
      </footer>
      <FloatingWhatsapp />
    </main>
  )
}
