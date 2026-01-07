# MuteTaxes UAE Landing Page

A modern, Next.js-powered landing page for MuteTaxes UAE tax compliance services.

## Tech Stack

- **Framework**: Next.js 15.1.0
- **React**: 18.3.1
- **TypeScript**: 5.7.2
- **Styling**: Tailwind CSS 3.4.16
- **UI Components**: Radix UI + Shadcn UI patterns

## Getting Started

### Development

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to view the application.

### Build

```bash
npm run build
npm start
```

## Project Structure

```
├── app/
│   ├── globals.css          # Global styles and Tailwind configuration
│   ├── layout.tsx           # Root layout with fonts and metadata
│   └── page.tsx             # Home page
├── src/
│   ├── components/ui/       # Reusable UI components (Button, Card, Badge, etc.)
│   ├── lib/                 # Utility functions
│   └── screens/
│       └── UaeHome/         # Main landing page sections
│           ├── sections/
│           │   ├── HeaderSection/
│           │   ├── HeroSection/
│           │   ├── SmartTaxAutomationSection/
│           │   ├── WhyChooseUsSection/
│           │   ├── ClientTestimonialsSection/
│           │   ├── TrustedBySection/
│           │   ├── ImpactStatsSection/
│           │   ├── PricingPlansSection/
│           │   ├── CallToActionSection/
│           │   ├── FAQSection/
│           │   └── FooterSection/
│           └── UaeHome.tsx
├── public/                  # Static assets (images, SVGs)
├── next.config.js          # Next.js configuration
└── tsconfig.json           # TypeScript configuration
```

## Key Features

- ✅ **Next.js Image Optimization**: All images use Next.js Image component for automatic optimization
- ✅ **TypeScript**: Full type safety throughout the application
- ✅ **Responsive Design**: Mobile-first approach with Tailwind CSS
- ✅ **SEO Optimized**: Proper meta tags and semantic HTML
- ✅ **Performance**: Static generation for optimal loading speed

## Recent Migration

This project was migrated from Vite + React to Next.js with the following improvements:

- Replaced all `<img>` tags with Next.js `<Image>` component for automatic image optimization
- Configured Next.js 15 with App Router
- Updated build system from Vite to Next.js
- Maintained all existing UI components and styling

## Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Create production build
- `npm start` - Start production server
- `npm run lint` - Run Next.js linting

## License

All rights reserved - MuteTaxes UAE 2026
