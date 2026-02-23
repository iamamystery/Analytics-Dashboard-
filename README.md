# Analytics Dashboard SaaS

A premium, enterprise-grade, full-stack Analytics Dashboard SaaS web application delivering real-time business intelligence, interactive data visualizations, automated reporting, and predictive analytics.

## Features

- **Real-time Business Intelligence**: Live KPIs, metrics, and performance indicators
- **Interactive Data Visualizations**: Line charts, bar charts, pie charts, heatmaps, and more
- **Automated Reporting**: PDF/CSV report generation with scheduling capabilities
- **Predictive Analytics**: AI-simulated forecasting for revenue, user growth, and trends
- **Role-based Access Control**: Admin, Manager, and Viewer roles with granular permissions
- **Dark/Light Mode**: Premium UI with glassmorphism and smooth animations
- **Data Source Management**: CSV upload and API integration capabilities

## Tech Stack

- **Frontend**: Next.js 16, React 19, TypeScript, Tailwind CSS 4, Framer Motion
- **Backend**: Next.js API Routes, Node.js
- **Database**: PostgreSQL (Prisma ORM)
- **Caching**: Redis
- **Authentication**: JWT with bcrypt
- **Charts**: Recharts
- **UI Components**: Radix UI primitives

## Prerequisites

- Node.js 18+
- PostgreSQL 14+
- Redis 6+
- npm or yarn

## Setup

1. **Clone the repository**:

```bash
git clone <repository-url>
cd analytics-dashboard
```

2. **Install dependencies**:

```bash
npm install
```

3. **Set up environment variables**:
   Create a `.env.local` file with the following variables:

```env
# Database
DATABASE_URL="postgresql://username:password@localhost:5432/analytics_dashboard"

# Redis
REDIS_URL="redis://localhost:6379"

# JWT
JWT_SECRET="your-super-secret-jwt-key-minimum-32-characters-long"
JWT_EXPIRES_IN="7d"

# App
NEXT_PUBLIC_APP_URL="http://localhost:3000"
NODE_ENV="development"
```

4. **Set up the database**:

```bash
npx prisma migrate dev --name init
npx prisma generate
npx prisma db seed
```

5. **Run the development server**:

```bash
npm run dev
```

6. **Open** [http://localhost:3000](http://localhost:3000)

## Default Login Credentials

- **Admin**: admin@analytics.com / admin123
- **Manager**: manager@analytics.com / manager123
- **Viewer**: viewer@analytics.com / viewer123

## Project Structure

```
├── src/
│   ├── app/                    # Next.js App Router
│   │   ├── (auth)/            # Authentication routes (group)
│   │   ├── (dashboard)/       # Dashboard routes (group)
│   │   ├── api/               # API routes
│   │   └── layout.tsx         # Root layout
│   ├── components/            # React components
│   │   ├── ui/               # UI primitives
│   │   ├── layout/           # Layout components
│   │   ├── charts/           # Chart components
│   │   ├── dashboard/        # Dashboard widgets
│   │   └── auth/             # Auth components
│   ├── lib/                   # Utilities and configurations
│   │   ├── prisma.ts         # Database client
│   │   ├── redis.ts          # Redis client
│   │   ├── auth.ts           # Authentication utilities
│   │   └── utils.ts          # Helper functions
│   ├── hooks/                 # Custom React hooks
│   ├── types/                 # TypeScript types
│   └── styles/               # Global styles
├── prisma/
│   └── schema.prisma         # Database schema
├── public/                   # Static assets
└── tests/                    # Test files
```

## Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run start` - Start production server
- `npm run lint` - Run ESLint
- `npm run db:migrate` - Run database migrations
- `npm run db:seed` - Seed the database

## License

MIT License
