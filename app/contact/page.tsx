"use client"

import type React from "react"

import { Navigation } from "@/components/navigation"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Mail, Phone, MapPin, Clock, MessageCircle, Facebook, Instagram, Linkedin, Twitter, Send } from "lucide-react"
import Link from "next/link"
import { useState } from "react"

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  })
  const [submitted, setSubmitted] = useState(false)

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }))
  }

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    // Handle form submission - integrate with your backend
    console.log("Form submitted:", formData)
    setSubmitted(true)
    setTimeout(() => {
      setFormData({ name: "", email: "", subject: "", message: "" })
      setSubmitted(false)
    }, 3000)
  }

  const handleWhatsApp = () => {
    const message = "Hello SkyEase! I need assistance with my flight or services."
    const whatsappUrl = `https://api.whatsapp.com/send/?phone=2347065904257&text=${encodeURIComponent(message)}`
    window.open(whatsappUrl, "_blank")
  }

  return (
    <main className="min-h-screen bg-background">
      <Navigation />

      {/* Hero Section */}
      <section className="py-12 md:py-20 bg-gradient-to-r from-primary/10 to-secondary/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-4">Get in Touch</h1>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            We're here to help with any questions about our services. Reach out to us through any channel that works
            best for you.
          </p>
        </div>
      </section>

      {/* Contact Methods */}
      <section className="py-12 md:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-4 gap-6 mb-12">
            {/* Phone */}
            <Card className="p-6 text-center hover:shadow-lg transition">
              <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mx-auto mb-4">
                <Phone className="w-6 h-6 text-primary" />
              </div>
              <h3 className="font-semibold text-foreground mb-2">Call Us</h3>
              <p className="text-muted-foreground text-sm mb-4">Available 24/7</p>
              <Link href="tel:+234XXXXXXXXXX">
                <Button variant="outline" className="w-full bg-transparent">
                  +234 (XXX) XXX-XXXX
                </Button>
              </Link>
            </Card>

            {/* Email */}
            <Card className="p-6 text-center hover:shadow-lg transition">
              <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mx-auto mb-4">
                <Mail className="w-6 h-6 text-primary" />
              </div>
              <h3 className="font-semibold text-foreground mb-2">Email Us</h3>
              <p className="text-muted-foreground text-sm mb-4">We'll reply within 2 hours</p>
              <Link href="mailto:support@skyease.com">
                <Button variant="outline" className="w-full bg-transparent">
                  support@skyease.com
                </Button>
              </Link>
            </Card>

            {/* WhatsApp */}
            <Card className="p-6 text-center hover:shadow-lg transition bg-green-50 dark:bg-green-950/20">
              <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center mx-auto mb-4">
                <MessageCircle className="w-6 h-6 text-green-600" />
              </div>
              <h3 className="font-semibold text-foreground mb-2">WhatsApp</h3>
              <p className="text-muted-foreground text-sm mb-4">Instant messaging support</p>
              <Button onClick={handleWhatsApp} className="w-full bg-green-600 hover:bg-green-700">
                Message on WhatsApp
              </Button>
            </Card>

            {/* Location */}
            <Card className="p-6 text-center hover:shadow-lg transition">
              <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mx-auto mb-4">
                <MapPin className="w-6 h-6 text-primary" />
              </div>
              <h3 className="font-semibold text-foreground mb-2">Visit Us</h3>
              <p className="text-muted-foreground text-sm">Lagos, Nigeria</p>
              <p className="text-muted-foreground text-sm mb-4">Multiple Airport Locations</p>
              <Button variant="outline" className="w-full bg-transparent">
                View Locations
              </Button>
            </Card>
          </div>

          {/* Hours Section */}
          <Card className="p-8 bg-card border-2 border-primary/20 mb-12">
            <div className="flex items-start gap-4">
              <Clock className="w-6 h-6 text-primary flex-shrink-0 mt-1" />
              <div>
                <h3 className="font-semibold text-foreground mb-4">Business Hours</h3>
                <div className="grid md:grid-cols-2 gap-4 text-sm">
                  <div>
                    <p className="text-muted-foreground">
                      <span className="font-medium text-foreground">Monday - Friday:</span> 6:00 AM - 10:00 PM
                    </p>
                  </div>
                  <div>
                    <p className="text-muted-foreground">
                      <span className="font-medium text-foreground">Saturday - Sunday:</span> 24 Hours
                    </p>
                  </div>
                  <div>
                    <p className="text-muted-foreground">
                      <span className="font-medium text-foreground">Emergency Support:</span> Available 24/7
                    </p>
                  </div>
                  <div>
                    <p className="text-muted-foreground">
                      <span className="font-medium text-foreground">Response Time:</span> Within 30 minutes
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </Card>
        </div>
      </section>

      {/* Contact Form & FAQ */}
      <section className="py-12 md:py-20 bg-muted/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-12">
            {/* Contact Form */}
            <div>
              <h2 className="text-3xl font-bold text-foreground mb-2">Send Us a Message</h2>
              <p className="text-muted-foreground mb-8">Fill out the form below and we'll get back to you shortly.</p>

              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-foreground mb-2">Full Name</label>
                  <Input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleInputChange}
                    placeholder="John Doe"
                    required
                    className="w-full"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-foreground mb-2">Email Address</label>
                  <Input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    placeholder="john@example.com"
                    required
                    className="w-full"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-foreground mb-2">Subject</label>
                  <Input
                    type="text"
                    name="subject"
                    value={formData.subject}
                    onChange={handleInputChange}
                    placeholder="How can we help?"
                    required
                    className="w-full"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-foreground mb-2">Message</label>
                  <textarea
                    name="message"
                    value={formData.message}
                    onChange={handleInputChange}
                    placeholder="Your message here..."
                    required
                    rows={5}
                    className="w-full px-3 py-2 border border-input rounded-md bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
                  />
                </div>

                <Button type="submit" className="w-full bg-primary hover:bg-primary/90 text-primary-foreground">
                  <Send className="w-4 h-4 mr-2" />
                  Send Message
                </Button>

                {submitted && (
                  <div className="p-4 bg-green-50 dark:bg-green-950/20 border border-green-200 rounded-md">
                    <p className="text-green-700 dark:text-green-400 text-sm">
                      Thank you! Your message has been sent successfully. We'll contact you soon.
                    </p>
                  </div>
                )}
              </form>
            </div>

            {/* FAQ Section */}
            <div>
              <h2 className="text-3xl font-bold text-foreground mb-2">Frequently Asked Questions</h2>
              <p className="text-muted-foreground mb-8">Find answers to common questions below.</p>

              <div className="space-y-4">
                <Card className="p-6">
                  <h3 className="font-semibold text-foreground mb-2">How do I book Absential Check-in?</h3>
                  <p className="text-muted-foreground text-sm">
                    Visit our airport protocol services page, fill in your flight details, and click "Get Help". You'll
                    be redirected to WhatsApp where our officers will guide you through the process.
                  </p>
                </Card>

                <Card className="p-6">
                  <h3 className="font-semibold text-foreground mb-2">Can I modify my booking?</h3>
                  <p className="text-muted-foreground text-sm">
                    Yes! You can modify bookings up to 24 hours before your flight. Contact us via WhatsApp or call our
                    support team for immediate assistance.
                  </p>
                </Card>

                <Card className="p-6">
                  <h3 className="font-semibold text-foreground mb-2">
                    What documents do I need for Absential Check-in?
                  </h3>
                  <p className="text-muted-foreground text-sm">
                    You'll need your passport, travel documents, booking reference, and any required visas. Our officers
                    will verify everything before proceeding.
                  </p>
                </Card>

                <Card className="p-6">
                  <h3 className="font-semibold text-foreground mb-2">How long does Absential Check-in take?</h3>
                  <p className="text-muted-foreground text-sm">
                    Typically 15-30 minutes depending on queue length. Our officers will handle everything while you
                    skip the regular queues.
                  </p>
                </Card>

                <Card className="p-6">
                  <h3 className="font-semibold text-foreground mb-2">Is hotel booking included in the service?</h3>
                  <p className="text-muted-foreground text-sm">
                    Hotel booking is a separate add-on service. You can book hotels through our platform at discounted
                    rates through our partner network.
                  </p>
                </Card>

                <Card className="p-6">
                  <h3 className="font-semibold text-foreground mb-2">What's the refund policy?</h3>
                  <p className="text-muted-foreground text-sm">
                    Refunds are available for cancellations made 48 hours before service delivery. Contact support for
                    any refund requests.
                  </p>
                </Card>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Social Media Section */}
      <section className="py-12 md:py-20 bg-primary text-primary-foreground">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Follow Us on Social Media</h2>
            <p className="text-lg opacity-90">Stay updated with the latest news, tips, and exclusive offers</p>
          </div>

          <div className="flex justify-center gap-6 flex-wrap mb-12">
            <Link href="https://facebook.com/skyease" target="_blank" rel="noopener noreferrer">
              <Button
                size="lg"
                variant="outline"
                className="border-primary-foreground text-primary-foreground hover:bg-primary-foreground hover:text-primary bg-transparent"
              >
                <Facebook className="w-5 h-5 mr-2" />
                Facebook
              </Button>
            </Link>

            <Link href="https://instagram.com/skyease" target="_blank" rel="noopener noreferrer">
              <Button
                size="lg"
                variant="outline"
                className="border-primary-foreground text-primary-foreground hover:bg-primary-foreground hover:text-primary bg-transparent"
              >
                <Instagram className="w-5 h-5 mr-2" />
                Instagram
              </Button>
            </Link>

            <Link href="https://twitter.com/skyease" target="_blank" rel="noopener noreferrer">
              <Button
                size="lg"
                variant="outline"
                className="border-primary-foreground text-primary-foreground hover:bg-primary-foreground hover:text-primary bg-transparent"
              >
                <Twitter className="w-5 h-5 mr-2" />
                Twitter
              </Button>
            </Link>

            <Link href="https://linkedin.com/company/skyease" target="_blank" rel="noopener noreferrer">
              <Button
                size="lg"
                variant="outline"
                className="border-primary-foreground text-primary-foreground hover:bg-primary-foreground hover:text-primary bg-transparent"
              >
                <Linkedin className="w-5 h-5 mr-2" />
                LinkedIn
              </Button>
            </Link>
          </div>

          <div className="text-center">
            <p className="text-primary-foreground/80 mb-6">Or connect with us directly:</p>
            <Button onClick={handleWhatsApp} size="lg" className="bg-green-500 hover:bg-green-600 text-white">
              <MessageCircle className="w-5 h-5 mr-2" />
              Chat on WhatsApp
            </Button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-card border-t border-border py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center text-sm text-muted-foreground">
          <p>&copy; 2025 SkyEase. All rights reserved.</p>
          <div className="flex justify-center gap-6 mt-4">
            <Link href="/privacy" className="hover:text-foreground">
              Privacy Policy
            </Link>
            <Link href="/terms" className="hover:text-foreground">
              Terms of Service
            </Link>
            <Link href="/contact" className="hover:text-foreground">
              Contact Us
            </Link>
          </div>
        </div>
      </footer>
    </main>
  )
}
