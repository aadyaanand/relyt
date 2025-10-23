# LYT - Battery Management & Eco Tracking

A modern, responsive Next.js web app focused on physical battery management and eco-tracking. LYT combines sustainability and utility in a calm, playful interface inspired by Headspace and Notion.

## 🌟 Features

### Core Features (MVP)
- **Battery Tracking**: Scan and track batteries with health monitoring
- **Drop-Off Finder**: Interactive map with local e-waste drop-off centers
- **Impact Dashboard**: Track environmental impact and eco points
- **User Accounts**: Sign up/login with Google or email authentication
- **Gamification**: Earn eco badges and track progress

### Advanced Features (Phase 2)
- **Battery Swap Board**: Local exchange network for battery sharing
- **Power Packs**: Create themed donation bundles
- **Revive Mode**: Step-by-step guide to safely revive weak batteries
- **Eco Library**: Open resource hub with DIY battery projects

## 🛠️ Tech Stack

- **Framework**: Next.js 14 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS with custom pastel palette
- **Database**: Prisma + PostgreSQL
- **UI Components**: Shadcn/UI
- **Animations**: Framer Motion
- **Maps**: Mapbox integration
- **Authentication**: NextAuth.js
- **Icons**: Lucide React

## 🚀 Getting Started

### Prerequisites

- Node.js 18+ 
- PostgreSQL database
- Google OAuth credentials (optional)
- Mapbox access token (optional)

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd relyt
```

2. Install dependencies:
```bash
npm install
```

3. Set up environment variables:
```bash
cp .env.example .env.local
```

Edit `.env.local` with your configuration:
```env
# Database
DATABASE_URL="postgresql://username:password@localhost:5432/lyt_db"

# NextAuth.js
NEXTAUTH_URL="http://localhost:3000"
NEXTAUTH_SECRET="your-secret-key-here"

# Google OAuth (optional)
GOOGLE_CLIENT_ID="your-google-client-id"
GOOGLE_CLIENT_SECRET="your-google-client-secret"

# Mapbox (optional)
MAPBOX_ACCESS_TOKEN="your-mapbox-access-token"
```

4. Set up the database:
```bash
npx prisma generate
npx prisma db push
```

5. Run the development server:
```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to view the app.

## 📁 Project Structure

```
src/
├── app/                    # Next.js App Router pages
│   ├── dashboard/         # Dashboard page
│   ├── batteries/         # Battery management page
│   ├── map/              # Drop-off locations page
│   ├── impact/           # Impact tracking page
│   └── auth/             # Authentication pages
├── components/           # Reusable UI components
│   ├── ui/              # Shadcn/UI components
│   ├── BatteryCard.tsx  # Battery display component
│   ├── ImpactStats.tsx  # Impact metrics component
│   ├── LytMascot.tsx    # Animated mascot component
│   ├── DropOffMap.tsx   # Map component
│   └── Navbar.tsx       # Navigation component
├── lib/                 # Utility libraries
│   └── prisma.ts        # Prisma client
└── utils/               # Utility functions
    ├── batteryHealth.ts # Battery health calculations
    └── impactCalc.ts    # Environmental impact calculations
```

## 🎨 Design System

### Color Palette
- **Primary Green**: #22c55e (sustainability focus)
- **Secondary Blue**: #3b82f6 (trust and reliability)
- **Accent Purple**: #8b5cf6 (gamification elements)
- **Neutral Slate**: #64748b (text and borders)

### Typography
- **Font**: Inter (clean, modern sans-serif)
- **Weights**: 400 (regular), 500 (medium), 600 (semibold), 700 (bold)

### Components
- **Cards**: Subtle shadows, rounded corners, hover effects
- **Buttons**: Rounded corners, smooth transitions
- **Animations**: Framer Motion for smooth micro-interactions

## 🔋 Battery Types Supported

- AA/AAA batteries
- C/D batteries
- 9V batteries
- Lithium-ion batteries
- Nickel-cadmium (NiCd)
- Nickel-metal hydride (NiMH)
- Lead-acid batteries
- Button cell batteries

## 🌱 Environmental Impact Tracking

The app calculates and tracks:
- **Waste Diverted**: Pounds of e-waste kept out of landfills
- **CO₂ Offset**: Kilograms of CO₂ emissions prevented
- **Water Saved**: Gallons of water conserved
- **Eco Points**: Gamified scoring system for user engagement

## 🔐 Authentication

- **Google OAuth**: Social login integration
- **Email/Password**: Traditional authentication
- **Session Management**: Secure session handling with NextAuth.js

## 📱 Responsive Design

- **Mobile-first**: Optimized for mobile devices
- **Tablet-friendly**: Adaptive layouts for tablets
- **Desktop**: Full-featured desktop experience
- **Touch-friendly**: Large touch targets for mobile interaction

## 🧪 Development

### Available Scripts

```bash
npm run dev          # Start development server
npm run build        # Build for production
npm run start        # Start production server
npm run lint         # Run ESLint
npm run type-check   # Run TypeScript type checking
```

### Database Management

```bash
npx prisma studio    # Open Prisma Studio
npx prisma generate  # Generate Prisma client
npx prisma db push   # Push schema changes
npx prisma migrate dev # Create and apply migration
```

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- **Design Inspiration**: Headspace, Notion
- **Icons**: Lucide React
- **UI Components**: Shadcn/UI
- **Animations**: Framer Motion
- **Database**: Prisma
- **Authentication**: NextAuth.js

## 📞 Support

For support, email support@lyt.app or join our community discussions.

---

Made with ❤️ for a more sustainable future.