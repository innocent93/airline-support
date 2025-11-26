// Database models and types for airline support system

export interface User {
  _id?: string
  email: string
  password: string
  firstName: string
  lastName: string
  phone: string
  userType: "passenger" | "staff" | "admin"
  createdAt: Date
}

export interface Booking {
  _id?: string
  userId: string
  flightNumber: string
  airline: string
  departureCity: string
  destinationCity: string
  departureDate: Date
  passengers: number
  status: "pending" | "confirmed" | "checked-in" | "boarded" | "completed"
  createdAt: Date
}

export interface BoardingPass {
  _id?: string
  bookingId: string
  userId: string
  passengerName: string
  flightNumber: string
  seatNumber: string
  boardingTime: Date
  qrCode: string
  status: "active" | "used" | "expired"
  createdAt: Date
}

export interface AirportService {
  _id?: string
  userId: string
  serviceType: "fast-track" | "luggage" | "lounge" | "assistance"
  status: "pending" | "confirmed" | "completed" | "cancelled"
  bookingId: string
  notes: string
  createdAt: Date
}

export interface TravelService {
  _id?: string
  userId: string
  serviceType: "hotel" | "transportation" | "visa" | "flight-assistance"
  details: {
    checkIn?: Date
    checkOut?: Date
    location?: string
    pickupLocation?: string
    dropoffLocation?: string
    visaCountry?: string
  }
  status: "pending" | "confirmed" | "completed" | "cancelled"
  createdAt: Date
}

export interface CheckInAssistance {
  _id?: string
  userId: string
  bookingId: string
  checkInMethod: "online" | "kiosk" | "counter" | "fast-track"
  checkInTime: Date
  luggageCount: number
  luggageWeight: number
  notes: string
  status: "pending" | "completed"
  createdAt: Date
}
