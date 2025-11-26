# SkyEase - Airline Support System

A comprehensive Next.js full-stack application for airport support, online check-in, boarding pass generation, and travel services.

## Features

### Client Features
- **User Authentication**: Secure signup and login
- **Online Check-in**: Multi-step check-in process with flight selection
- **E-Boarding Pass**: Digital boarding pass generation with QR code
- **Travel Services**: Hotel booking, transportation, visa assistance
- **Booking Management**: Track and manage all bookings

### Admin Features
- **Dashboard**: Real-time analytics and statistics
- **User Management**: Monitor and manage user accounts
- **Booking Monitoring**: View and track all bookings
- **Service Management**: Configure and manage available services
- **Support Tickets**: Handle customer support requests

## Technology Stack

- **Frontend**: React, TypeScript, Tailwind CSS, Shadcn UI
- **Backend**: Next.js App Router, API Routes
- **Database**: MongoDB (ready to integrate)
- **Authentication**: JWT tokens (ready to implement)
- **Styling**: Tailwind CSS v4 with custom design tokens

## Project Structure

\`\`\`
app/
├── page.tsx                 # Landing page
├── login/page.tsx          # Login page
├── signup/page.tsx         # Signup page
├── dashboard/page.tsx      # User dashboard
├── boarding-pass/page.tsx  # Boarding pass display
├── admin/page.tsx          # Admin dashboard
├── services/
│   ├── page.tsx            # Services overview
│   ├── hotel/page.tsx      # Hotel booking
│   ├── transportation/page.tsx  # Transportation service
│   └── visa/page.tsx       # Visa assistance
├── api/
│   ├── auth/               # Authentication endpoints
│   ├── bookings/           # Booking endpoints
│   ├── check-in/           # Check-in endpoints
│   ├── services/           # Service booking endpoints
│   └── admin/              # Admin endpoints
└── globals.css             # Global styles

components/
├── navigation.tsx          # Main navigation
├── hero-section.tsx        # Hero section
├── services-grid.tsx       # Services grid
├── check-in-flow.tsx       # Check-in flow component
├── boarding-pass.tsx       # Boarding pass component
├── bookings-list.tsx       # Bookings list
├── services-overview.tsx   # Services overview
└── ui/                     # Shadcn UI components

lib/
├── db.ts                   # Database models and types
├── api-client.ts           # Client-side API utilities
└── utils.ts                # Utility functions
\`\`\`

## API Endpoints

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - User login

### Bookings
- `POST /api/bookings/create` - Create new booking

### Check-in
- `POST /api/check-in/online` - Perform online check-in

### Services
- `POST /api/services/book` - Book a service

### Admin
- `GET /api/admin/stats` - Get dashboard statistics
- `GET /api/admin/users` - Get user list

### Utilities
- `POST /api/utils/qr-generator` - Generate QR codes

## Getting Started

### Installation

1. Clone the repository
2. Install dependencies:
   \`\`\`bash
   npm install
   \`\`\`

3. Set up environment variables (create `.env.local`):
   \`\`\`
   NEXT_PUBLIC_API_URL=http://localhost:3000
   DATABASE_URL=your_mongodb_url
   JWT_SECRET=your_jwt_secret
   \`\`\`

4. Run the development server:
   \`\`\`bash
   npm run dev
   \`\`\`

5. Open http://localhost:3000 in your browser

### Development

- **Format code**: `npm run format`
- **Lint code**: `npm run lint`
- **Build**: `npm run build`
- **Run production**: `npm start`

## Integration Checklist

To complete the integration with real services:

- [ ] Connect MongoDB database
- [ ] Implement JWT authentication
- [ ] Add password hashing (bcrypt)
- [ ] Implement email notifications
- [ ] Add payment processing (Stripe)
- [ ] Setup QR code generation
- [ ] Add flight API integration
- [ ] Implement hotel booking integration
- [ ] Add transportation service integration
- [ ] Setup visa documentation system

## Color Scheme

- **Primary**: Deep Ocean Blue (#0066cc)
- **Secondary/Accent**: Soft Teal (#0099cc)
- **Background**: Light Gray (#f8f9fa)
- **Text**: Dark Gray (#1a1a1a)

## Support

For support or questions, contact: support@skyease.com

## License

MIT License - All rights reserved
