# UAE Landing Page - Next.js

A fully responsive UAE tax compliance landing page built with Next.js 15, TypeScript, and Tailwind CSS.

## Features

- ✅ **Next.js 15** with App Router
- ✅ **TypeScript** for type safety
- ✅ **Tailwind CSS** for styling
- ✅ **Shadcn UI** components
- ✅ **Next.js Image Optimization** for all images
- ✅ **Fully Responsive** - Mobile, Tablet, and Desktop
- ✅ **Google Fonts** integration (Bricolage Grotesque, Inter, Poppins, Figtree, Manrope)
- ✅ **Custom Animations** with Tailwind

## Responsive Breakpoints

- **Mobile**: 320px - 639px (sm)
- **Tablet**: 640px - 1023px (md)
- **Desktop**: 1024px+ (lg, xl, 2xl)

## Getting Started

### Prerequisites

- Node.js 18.x or later
- npm or yarn

### Installation

1. Install dependencies:

```bash
npm install
```

2. Run the development server:

```bash
npm run dev
```

3. Open [http://localhost:3000](http://localhost:3000) in your browser.

## Build for Production

```bash
npm run build
npm start
```

## Project Structure

```
UAE-langingPage/
├── app/
│   ├── globals.css          # Global styles and Tailwind
│   ├── layout.tsx           # Root layout with fonts
│   └── page.tsx             # Main page with all sections
├── components/
│   ├── sections/            # All page sections
│   │   ├── HeaderSection.tsx
│   │   ├── HeroSection.tsx
│   │   ├── TrustedByBrandsSection.tsx
│   │   ├── SmartTaxBenefitsSection.tsx
│   │   ├── WhyChooseUsSection.tsx
│   │   ├── ImpactStatsSection.tsx
│   │   ├── PricingPlansSection.tsx
│   │   ├── ClientTestimonialsSection.tsx
│   │   ├── FAQSection.tsx
│   │   ├── CallToActionSection.tsx
│   │   └── FooterSection.tsx
│   └── ui/                  # Shadcn UI components
│       ├── accordion.tsx
│       ├── avatar.tsx
│       ├── badge.tsx
│       ├── button.tsx
│       └── card.tsx
├── lib/
│   └── utils.ts             # Utility functions
├── public/                  # Static assets (81 images)
├── next.config.ts           # Next.js configuration
├── tailwind.config.js       # Tailwind CSS configuration
└── tsconfig.json            # TypeScript configuration
```

## Sections Overview

1. **HeaderSection** - Hero header with trust badge and CTA buttons
2. **HeroSection** - Main hero with background image and expert cards
3. **TrustedByBrandsSection** - Brand logos and trust indicators
4. **SmartTaxBenefitsSection** - Service benefits and features
5. **WhyChooseUsSection** - Value propositions
6. **ImpactStatsSection** - Statistics and metrics
7. **PricingPlansSection** - Pricing tiers with accordion
8. **ClientTestimonialsSection** - Customer testimonials
9. **FAQSection** - Frequently asked questions
10. **CallToActionSection** - Final conversion section
11. **FooterSection** - Footer with links and info

## Responsive Design Features

### Mobile (sm: 640px)
- Stacked layouts
- Smaller text sizes
- Full-width buttons
- Simplified navigation
- Hidden decorative elements

### Tablet (md: 768px)
- 2-column grids
- Medium text sizes
- Flexible button layouts
- Optimized spacing

### Desktop (lg: 1024px+)
- Multi-column layouts
- Large text sizes
- Side-by-side content
- Full decorative elements
- Floating cards and effects

## Technologies Used

- **Next.js 16** - React framework
- **TypeScript** - Type safety
- **Tailwind CSS** - Utility-first CSS
- **Radix UI** - Headless UI components
- **Shadcn UI** - Pre-built component library
- **next/image** - Optimized image loading
- **next/font** - Font optimization

## Performance Optimizations

- Image optimization with Next.js Image component
- Font optimization with next/font
- Lazy loading for images
- Responsive images with multiple sizes
- CSS-in-JS with Tailwind
- Tree-shaking and code splitting

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)
- Mobile browsers (iOS Safari, Chrome Mobile)

## Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm start` - Start production server
- `npm run lint` - Run ESLint

## License

All Rights Reserved - MuteTaxes 2026
