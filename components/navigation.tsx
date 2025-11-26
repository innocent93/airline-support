"use client"

import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Menu, X, LogOut, User } from "lucide-react"
import { useState, useEffect } from "react"
import { useRouter } from "next/navigation"

export function Navigation() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [isAuthenticated, setIsAuthenticated] = useState(false)
  const [userDropdownOpen, setUserDropdownOpen] = useState(false)
  const [user, setUser] = useState<any>(null)
  const router = useRouter()

  useEffect(() => {
    const token = localStorage.getItem("authToken")
    const userData = localStorage.getItem("user")
    if (token && userData) {
      setIsAuthenticated(true)
      setUser(JSON.parse(userData))
    }
  }, [])

  const handleLogout = () => {
    localStorage.removeItem("authToken")
    localStorage.removeItem("user")
    setIsAuthenticated(false)
    setUser(null)
    setUserDropdownOpen(false)
    router.push("/")
  }

  return (
    <nav className="sticky top-0 z-50 bg-card border-b border-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2">
            <div className="w-8 h-8 bg-primary rounded-full flex items-center justify-center">
              <span className="text-primary-foreground font-bold">✈</span>
            </div>
            <span className="font-bold text-xl text-foreground hidden sm:inline">SkyEase</span>
          </Link>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center gap-8">
            <Link href="/" className="text-foreground hover:text-primary transition">
              Home
            </Link>
            <Link href="/services" className="text-foreground hover:text-primary transition">
              Services
            </Link>
            {isAuthenticated && (
              <>
                <Link href="/dashboard" className="text-foreground hover:text-primary transition">
                  Dashboard
                </Link>
                <Link href="/bookings" className="text-foreground hover:text-primary transition">
                  Bookings
                </Link>
              </>
            )}
            <Link href="/about" className="text-foreground hover:text-primary transition">
              About
            </Link>
            <Link href="/contact" className="text-foreground hover:text-primary transition">
              Contact
            </Link>
          </div>

          {/* Auth Buttons / User Dropdown */}
          <div className="hidden md:flex items-center gap-3 relative">
            {isAuthenticated ? (
              <div className="relative">
                <button
                  onClick={() => setUserDropdownOpen(!userDropdownOpen)}
                  className="flex items-center gap-2 px-4 py-2 rounded-lg bg-primary/10 hover:bg-primary/20 transition text-primary"
                >
                  <User size={18} />
                  <span className="text-sm font-medium">{user?.firstName || "User"}</span>
                </button>

                {userDropdownOpen && (
                  <div className="absolute right-0 mt-2 w-48 bg-card border border-border rounded-lg shadow-lg z-50">
                    <div className="p-4 border-b border-border">
                      <p className="text-sm font-medium text-foreground">{user?.email}</p>
                      <p className="text-xs text-muted-foreground">{user?.userType || "Passenger"}</p>
                    </div>
                    <Link href="/dashboard" className="block px-4 py-2 hover:bg-muted transition">
                      Dashboard
                    </Link>
                    <Link href="/profile" className="block px-4 py-2 hover:bg-muted transition">
                      Profile
                    </Link>
                    <button
                      onClick={handleLogout}
                      className="w-full text-left px-4 py-2 hover:bg-muted transition flex items-center gap-2 text-destructive"
                    >
                      <LogOut size={16} />
                      Logout
                    </button>
                  </div>
                )}
              </div>
            ) : (
              <>
                <Link href="/login">
                  <Button variant="outline">Login</Button>
                </Link>
                <Link href="/signup">
                  <Button className="bg-primary hover:bg-primary/90">Sign Up</Button>
                </Link>
              </>
            )}
          </div>

          {/* Mobile Menu Button */}
          <button className="md:hidden" onClick={() => setMobileMenuOpen(!mobileMenuOpen)}>
            {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div className="md:hidden pb-4 border-t border-border">
            <Link href="/" className="block py-2 text-foreground">
              Home
            </Link>
            <Link href="/services" className="block py-2 text-foreground">
              Services
            </Link>
            {isAuthenticated && (
              <>
                <Link href="/dashboard" className="block py-2 text-foreground">
                  Dashboard
                </Link>
                <Link href="/bookings" className="block py-2 text-foreground">
                  Bookings
                </Link>
              </>
            )}
            <Link href="/about" className="block py-2 text-foreground">
              About
            </Link>
            <Link href="/contact" className="block py-2 text-foreground">
              Contact
            </Link>

            <div className="border-t border-border pt-4 mt-4">
              {isAuthenticated ? (
                <>
                  <p className="py-2 text-sm font-medium text-foreground">{user?.firstName}</p>
                  <Link href="/profile" className="block py-2 text-sm text-foreground">
                    Profile
                  </Link>
                  <button
                    onClick={handleLogout}
                    className="w-full text-left py-2 text-sm text-destructive flex items-center gap-2"
                  >
                    <LogOut size={16} />
                    Logout
                  </button>
                </>
              ) : (
                <div className="flex gap-2">
                  <Link href="/login" className="flex-1">
                    <Button variant="outline" className="w-full bg-transparent">
                      Login
                    </Button>
                  </Link>
                  <Link href="/signup" className="flex-1">
                    <Button className="w-full bg-primary hover:bg-primary/90">Sign Up</Button>
                  </Link>
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </nav>
  )
}
