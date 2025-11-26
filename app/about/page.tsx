import { Navigation } from "@/components/navigation"

export default function About() {
  return (
    <main>
      <Navigation />
      <section className="min-h-screen bg-muted/50 py-16">
        <div className="max-w-4xl mx-auto px-4">
          <div className="space-y-8">
            <div>
              <h1 className="text-4xl font-bold text-foreground mb-4">About SkyEase</h1>
              <p className="text-lg text-muted-foreground">
                Your comprehensive airline support and travel assistance platform
              </p>
            </div>

            <div className="bg-card border border-border rounded-lg p-8 space-y-6">
              <div>
                <h2 className="text-2xl font-bold text-foreground mb-4">Our Mission</h2>
                <p className="text-muted-foreground leading-relaxed">
                  At SkyEase, we're committed to revolutionizing the travel experience by providing seamless,
                  hassle-free airport services and comprehensive travel support. Our mission is to make every journey
                  smooth, convenient, and memorable.
                </p>
              </div>

              <div>
                <h2 className="text-2xl font-bold text-foreground mb-4">What We Offer</h2>
                <ul className="space-y-3 text-muted-foreground">
                  <li className="flex gap-3">
                    <span className="text-primary font-bold">✓</span>
                    <span>Fast-track airport check-in with absential assistance</span>
                  </li>
                  <li className="flex gap-3">
                    <span className="text-primary font-bold">✓</span>
                    <span>Digital boarding pass generation and management</span>
                  </li>
                  <li className="flex gap-3">
                    <span className="text-primary font-bold">✓</span>
                    <span>Hotel booking and accommodation services</span>
                  </li>
                  <li className="flex gap-3">
                    <span className="text-primary font-bold">✓</span>
                    <span>Transportation and ground handling</span>
                  </li>
                  <li className="flex gap-3">
                    <span className="text-primary font-bold">✓</span>
                    <span>Visa assistance and travel documentation</span>
                  </li>
                  <li className="flex gap-3">
                    <span className="text-primary font-bold">✓</span>
                    <span>24/7 travel concierge support</span>
                  </li>
                </ul>
              </div>

              <div>
                <h2 className="text-2xl font-bold text-foreground mb-4">Why Choose SkyEase?</h2>
                <p className="text-muted-foreground leading-relaxed">
                  We understand that travel can be stressful. That's why we've built a platform that puts your
                  convenience first. From the moment you book with us until you reach your destination, we're committed
                  to providing professional, reliable, and customer-centric service.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  )
}
