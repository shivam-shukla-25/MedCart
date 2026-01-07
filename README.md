# MedCart UI - Order Details Page

A React-based order confirmation page for MedCart, an online pharmacy platform. This project showcases a pixel-perfect implementation of a Figma design with full responsive support across all device sizes.

## Table of Contents

- [Getting Started](#getting-started)
- [Available Scripts](#available-scripts)
- [Project Structure](#project-structure)
- [Components](#components)
- [Styling](#styling)
- [Responsive Breakpoints](#responsive-breakpoints)

## Getting Started

### Prerequisites

- Node.js (v18 or higher recommended)
- npm or yarn

### Installation

1. Clone the repository or navigate to the project directory:

```bash
cd MedCartUI
```

2. Install dependencies:

```bash
npm install
```

3. Start the development server:

```bash
npm run dev
```

4. Open your browser and visit `http://localhost:5173`

## Available Scripts

| Command | Description |
|---------|-------------|
| `npm run dev` | Starts the development server with hot reload |
| `npm run build` | Builds the app for production |
| `npm run preview` | Preview the production build locally |
| `npm run lint` | Run ESLint to check for code issues |

## Project Structure

```
src/
├── components/
│   ├── Header/
│   │   ├── Header.jsx / Header.scss
│   │   ├── Logo.jsx / Logo.scss
│   │   ├── LocationSelector.jsx / LocationSelector.scss
│   │   ├── SearchBar.jsx / SearchBar.scss
│   │   └── NavActions.jsx / NavActions.scss
│   │
│   ├── OrderSuccess/
│   │   ├── OrderSuccessSection.jsx / OrderSuccessSection.scss
│   │   ├── SuccessIcon.jsx / SuccessIcon.scss
│   │   └── PrescriptionCard.jsx / PrescriptionCard.scss
│   │
│   └── OrderDetails/
│       ├── DeliveryDetails.jsx / DeliveryDetails.scss
│       ├── OrderSummary.jsx / OrderSummary.scss
│       ├── OrderItem.jsx / OrderItem.scss
│       ├── PriceBreakdown.jsx / PriceBreakdown.scss
│       ├── SavingsBanner.jsx / SavingsBanner.scss
│       ├── PaymentDetails.jsx / PaymentDetails.scss
│       └── ActionButtons.jsx / ActionButtons.scss
│
├── pages/
│   └── OrderDetailsPage.jsx / OrderDetailsPage.scss
│
├── App.jsx
├── main.jsx
└── index.css
```

## Components

### Header Components

| Component | Description |
|-----------|-------------|
| **Header** | Main header container with logo, location selector, search bar, and navigation actions |
| **Logo** | MedCart brand logo |
| **LocationSelector** | Dropdown for selecting delivery location |
| **SearchBar** | Search input for finding products |
| **NavActions** | Navigation items including Login, Cart, and Become a Seller |

### Order Success Components

| Component | Description |
|-----------|-------------|
| **OrderSuccessSection** | Green gradient section displaying order confirmation with confetti animation |
| **SuccessIcon** | Checkmark icon indicating successful order placement |
| **PrescriptionCard** | White card showing prescription review status with document preview |

### Order Details Components

| Component | Description |
|-----------|-------------|
| **DeliveryDetails** | Shows delivery address and expected delivery date |
| **OrderSummary** | Lists ordered items with quantities and prices |
| **OrderItem** | Individual item display with name, quantity, and price |
| **PriceBreakdown** | Detailed price breakdown including MRP, discounts, and fees |
| **SavingsBanner** | Highlighted banner showing total savings on the order |
| **PaymentDetails** | Payment method information with transaction details |
| **ActionButtons** | CTA buttons for "Explore more" and "Track Order" |

## Styling

### Methodology

- **BEM (Block Element Modifier)**: All components follow BEM naming convention for CSS classes
  - Block: `.component-name`
  - Element: `.component-name__element`
  - Modifier: `.component-name__element--modifier`

### Technology

- **SCSS**: Each component has its own `.scss` file for scoped styling
- **Tailwind CSS**: Used for utility classes via `index.css`
- **Poppins Font**: Primary font family used throughout the application

### Key Styling Features

- Pixel-perfect implementation matching Figma designs
- Hidden scrollbars with maintained scroll functionality
- Sticky action buttons at the bottom of the order details section
- Smooth scroll behavior on mobile devices
- Gradient backgrounds for visual appeal

## Responsive Breakpoints

The application is fully responsive with the following breakpoints:

| Breakpoint | Width | Layout |
|------------|-------|--------|
| **Mobile** | < 768px | Stacked layout (vertical) |
| **Tablet** | 768px - 1023px | Side-by-side (55% / 45%) |
| **Small Laptop** | 1024px - 1439px | Side-by-side (58% / 42%) |
| **Desktop** | 1440px - 1919px | Side-by-side (60% / 40%) |
| **Large Desktop** | 1920px - 2559px | Side-by-side (62% / 38%) |
| **Ultra-wide** | 2560px+ | Side-by-side (65% / 35%) |

### Mobile-Specific Features

- Full-screen order success section with scroll to reveal details
- Fixed action buttons at the bottom with shadow
- Centered logo in header
- Hidden search bar and simplified navigation
- Text wrapping optimizations for smaller screens

## Tech Stack

- **React 18** - UI library
- **Vite** - Build tool and development server
- **SCSS** - CSS preprocessor
- **Tailwind CSS** - Utility-first CSS framework
- **ESLint** - Code linting

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)
- Mobile browsers (iOS Safari, Chrome for Android)
