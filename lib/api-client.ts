// Client-side API utilities

export const apiClient = {
  async register(data: any) {
    const response = await fetch("/api/auth/register", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
    })
    return response.json()
  },

  async login(email: string, password: string) {
    const response = await fetch("/api/auth/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email, password }),
    })
    return response.json()
  },

  async createBooking(data: any) {
    const response = await fetch("/api/bookings/create", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
    })
    return response.json()
  },

  async checkIn(data: any) {
    const response = await fetch("/api/check-in/online", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
    })
    return response.json()
  },

  async bookService(data: any) {
    const response = await fetch("/api/services/book", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
    })
    return response.json()
  },

  async getStats() {
    const response = await fetch("/api/admin/stats")
    return response.json()
  },

  async getUsers() {
    const response = await fetch("/api/admin/users")
    return response.json()
  },

  async generateQR(data: string) {
    const response = await fetch("/api/utils/qr-generator", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ data }),
    })
    return response.json()
  },
}
