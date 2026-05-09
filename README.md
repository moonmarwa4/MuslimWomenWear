# Noor Collection — Islamic Modest Fashion E-Commerce

A modern, elegant e-commerce web application for Islamic women's clothing, built with Next.js 16, TypeScript, and Tailwind CSS.

## Features

- **Beautiful Homepage** with hero section, featured products, flash sales, and customer reviews
- **Product Catalog** with category filtering, sorting, and search
- **Product Detail Pages** with image gallery, color/size selection, and related products
- **Shopping Cart** with slide-out panel and full cart page
- **Responsive Design** optimized for mobile, tablet, and desktop
- **About & Contact Pages** with FAQ section and contact form
- **State Management** with Zustand for cart functionality

## Categories

- Abayas
- Hijabs & Khimars
- Modest Dresses
- Matching Sets
- Accessories

## Tech Stack

- **Framework**: Next.js 16 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS v4
- **State Management**: Zustand
- **Icons**: Lucide React
- **Fonts**: Inter + Playfair Display (Google Fonts)

## Getting Started

```bash
# Install dependencies
npm install

# Run development server
npm run dev

# Build for production
npm run build

# Start production server
npm start
```

The app will be available at [http://localhost:3000](http://localhost:3000).

## Project Structure

```
src/
├── app/
│   ├── about/           # About us page
│   ├── cart/             # Shopping cart page
│   ├── collections/     # Category collection pages
│   │   └── [category]/
│   ├── contact/         # Contact page with FAQ
│   ├── products/        # Product detail pages
│   │   └── [slug]/
│   ├── globals.css      # Global styles
│   ├── layout.tsx       # Root layout
│   └── page.tsx         # Homepage
├── components/
│   ├── AnnouncementBar.tsx
│   ├── CartSheet.tsx
│   ├── CategoryShowcase.tsx
│   ├── FeaturedProducts.tsx
│   ├── FlashSale.tsx
│   ├── Footer.tsx
│   ├── Header.tsx
│   ├── HeroSection.tsx
│   ├── ProductCard.tsx
│   ├── Reviews.tsx
│   └── ShippingBanner.tsx
└── lib/
    ├── products.ts      # Product data & helpers
    ├── store.ts         # Zustand cart store
    └── types.ts         # TypeScript types
```
