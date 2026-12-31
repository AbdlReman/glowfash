# Ornato - Elegant Jewelry Store Landing Page Template

**Ornato** is a Next.js Elegant Jewelry Store Landing Page Template crafted with a modern architecture, rich aesthetics, and a premium visual user experience. Built using Next.js 16 App Router, React 19, TypeScript, and Tailwind CSS v4.

---

## 🌟 Key Features

- **Modern Luxury Design**: Warm golden accents (`#E6A453`), serif headings (Cormorant), cursive accents (The Nautigal), and smooth scroll-reveal animations.
- **Multi-Page Layouts**: Complete page structures for **Home**, **About**, **Shop**, **Product Detail**, **Cart**, **Checkout**, **Order Tracking**, **Account**, **Wishlist**, **Blog**, **FAQs**, and **Contact**.
- **Interactive Hero Carousel**: Built on Embla Carousel with automated CSS state transitions, direction-aware background effects, and staggered reveal animations.
- **E-Commerce Flow**: Shopping cart, multi-step checkout, order tracking, and customer account dashboard with shared `CheckoutSteps` navigation.
- **Shared UI System**: Modal, Input, Checkbox, Select, and Button components built with Base UI and `class-variance-authority` (CVA).
- **Tailwind CSS v4 `@theme` Engine**: Pure CSS design tokens with custom grid utilities (`row`, `column-6`, etc.) and animation keyframes without legacy JS configuration files.
- **Full Type Safety**: Clean TypeScript definitions across all sections and data models.

---

## 🚀 Getting Started

### Prerequisites

Ensure you have **Node.js** (v18+ recommended) and `npm` installed.

### Installation

Clone the repository and install dependencies:

```bash
# Install project dependencies
npm install
```

### Development Server

Run the development server locally:

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to view the application.

---

## 🛠️ Build & Type Verification

To check TypeScript types and build the production bundle:

```bash
# Typecheck codebase
npx tsc --noEmit

# Build production bundle
npm run build
```

---

## 📁 Project Structure

```
├── src/
│   ├── app/                # Next.js 16 App Router page routes (Home, Shop, Cart, Account, etc.)
│   ├── components/         # Modular UI & Section components
│   │   ├── layout/         # Header, Footer, Navbar, Section wrappers
│   │   ├── sections/       # Hero, About, FeaturedProducts, ShopCatalog, Checkout, etc.
│   │   ├── modals/         # Auth, Cart, Search, Address, Order Success modals
│   │   └── ui/             # Button, Modal, Input, Carousel, ScrollReveal, Preloader
│   ├── data/               # Structured data files (shop, blog, navbar, testimonials)
│   ├── css/                # Tailwind CSS v4 globals, grid system, and utility styles
│   ├── hooks/              # Custom React hooks (useAnimatedCounter, useFormatDate, etc.)
│   └── lib/                # Utility helper functions (cn, clsx)
├── design.md               # Design system & token documentation
└── README.md               # Project documentation
```

---

## 📄 License

This project is licensed under the MIT License.
