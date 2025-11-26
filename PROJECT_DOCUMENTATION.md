# Kalpa Mart - Project Documentation

## 1. Project Overview
**Kalpa Mart** is a social e-commerce platform designed to connect local vendors with customers, specifically targeting the Nepali market. It aims to revolutionize online shopping by combining traditional e-commerce with social media features like stories and live selling.

**Mission:** To empower Nepali entrepreneurs and provide customers with authentic, quality products from trusted local sellers.

## 2. Technology Stack
The project is built using a modern, high-performance tech stack:

-   **Framework:** [Next.js 16](https://nextjs.org/) (App Router)
-   **Library:** [React 19](https://react.dev/)
-   **Language:** [TypeScript](https://www.typescriptlang.org/)
-   **Styling:** [Tailwind CSS v4](https://tailwindcss.com/)
-   **UI Components:** [Radix UI](https://www.radix-ui.com/) (likely via shadcn/ui)
-   **State Management:** [Redux Toolkit](https://redux-toolkit.js.org/) & React Redux
-   **Form Handling:** React Hook Form + Zod
-   **Icons:** Lucide React, Tabler Icons
-   **Charts:** Recharts
-   **Animations:** Framer Motion

## 3. Project Architecture

### Directory Structure
The project follows the Next.js App Router structure:

-   `app/`: Main application routes.
    -   `(auth)/`: Authentication routes (Login, Register).
    -   `(ecom)/`: Customer-facing e-commerce routes (Home, Product, Cart, etc.).
    -   `admin/`: Administrative dashboard and management tools.
    -   `vendor/`: Vendor-specific dashboard and tools.
-   `components/`: Reusable UI components.
-   `store/`: Redux state management configuration and slices.
-   `lib/`: Utility functions and constants (static data).
-   `types/`: TypeScript type definitions.
-   `public/`: Static assets (images, icons).

### State Management
Global state is managed using **Redux Toolkit**.
-   **Store:** Configured in `store/store.ts`.
-   **Slices:**
    -   `cartSlice`: Manages shopping cart items.
    -   `wishlistSlice`: Manages user wishlist.
    -   `themeSlice`: Manages UI theme preferences.

## 4. Key Features

### Customer Portal (`(ecom)`)
-   **Product Browsing:** Categories, Search, Product Details.
-   **Shopping:** Cart management, Checkout process.
-   **User Account:** Profile management, Order history, Wishlist.
-   **Information:** About Us, Contact, FAQs.
-   **Vendor Onboarding:** "Become a Vendor" application flow.

### Admin Dashboard (`admin`)
-   **Overview:** Dashboard with key metrics.
-   **Management:**
    -   Products, Orders, Customers, Vendors.
    -   Categories, Campaigns, Coupons.
    -   Commissions, Payouts.
    -   System Settings, Security, Support.
    -   Analytics: Detailed reports and insights.

### Vendor Portal (`vendor`)
-   **Dashboard:** Sales and performance overview.
-   **Product Management:** Add/Edit products.
-   **Order Management:** View and process orders.

## 5. Getting Started

### Prerequisites
-   Node.js (Latest LTS recommended)
-   npm, yarn, pnpm, or bun

### Installation

1.  Clone the repository:
    ```bash
    git clone <repository-url>
    cd kalpa-mart
    ```

2.  Install dependencies:
    ```bash
    npm install
    # or
    yarn install
    # or
    pnpm install
    ```

3.  Run the development server:
    ```bash
    npm run dev
    ```

4.  Open [http://localhost:3000](http://localhost:3000) in your browser.

## 6. Data Source
Currently, the application uses static data defined in `lib/constants.ts` for:
-   Contact Information
-   About Page Content
-   FAQs
-   Dummy Products (Best Sellers, Featured, etc.)
-   Banners and Collections

This structure allows for easy migration to a dynamic backend API in the future.
