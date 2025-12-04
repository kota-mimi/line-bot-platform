# LINE Bot Platform

A SaaS platform for creating custom LINE Bots with AI characters. Build powerful health and wellness bots for individuals, businesses, and personal trainers.

## Features

### 🤖 Multi-Tenant Bot Management
- Create multiple bot instances
- Independent LINE channel configuration
- Custom AI character settings per bot

### 🎯 Target Audiences
- **Individual**: Personal health tracking bots
- **Business**: Employee wellness programs  
- **Personal Trainers**: Client management bots

### 🧠 AI Character Engine
- Health-focused personas (Sparta mode, friendly mode)
- Multi-language support
- Customizable conversation styles

### 📊 Analytics & Insights
- User engagement metrics
- Health data tracking
- Progress reports

## Tech Stack

- **Frontend**: Next.js 15, React 19, TypeScript
- **Backend**: Next.js API Routes
- **Database**: Firebase Firestore (multi-tenant)
- **Authentication**: NextAuth.js
- **Payment**: Stripe Connect
- **AI**: Google Gemini API
- **Messaging**: LINE Messaging API

## Development

```bash
# Install dependencies
npm install

# Run development server
npm run dev

# Build for production
npm run build
```

## Environment Setup

Copy `.env.example` to `.env.local` and configure your environment variables.

## Project Structure

```
src/
├── app/              # Next.js 13+ App Router
├── components/       # Reusable UI components
├── lib/              # Utility libraries
├── services/         # Business logic & API services
├── types/            # TypeScript type definitions
└── utils/            # Helper functions
```

## Getting Started

1. Clone the repository
2. Install dependencies: `npm install`
3. Configure environment variables
4. Run development server: `npm run dev`
5. Visit `http://localhost:3000`

## License

Private - All Rights Reserved