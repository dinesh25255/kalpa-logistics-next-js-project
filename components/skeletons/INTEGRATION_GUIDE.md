# Skeleton Integration Guide

This guide details how to integrate the generated skeleton components into your Next.js application pages.

## General Pattern

The recommended pattern is to use the skeleton as a full-page replacement during the initial data fetch. This prevents layout shift and provides an immediate visual structure.

### 1. Client Components (with React Query / SWR / useEffect)

For client-side data fetching, conditionally render the skeleton based on the `isLoading` state.

```tsx
"use client";

import { useQuery } from "@tanstack/react-query";
import HomePageSkeleton from "@/components/skeletons/ecom/HomePageSkeleton";
import { fetchHomeData } from "@/lib/api";

export default function HomePage() {
  const { data, isLoading } = useQuery({
    queryKey: ["homeData"],
    queryFn: fetchHomeData,
  });

  if (isLoading) {
    return <HomePageSkeleton />;
  }

  return <main>{/* Actual Page Content */}</main>;
}
```

### 2. Server Components (with Suspense)

For Next.js App Router server components, wrap your page content in a `Suspense` boundary and pass the skeleton as the `fallback`.

**`app/(ecom)/page.tsx`**

```tsx
import { Suspense } from "react";
import HomePageContent from "./HomePageContent"; // Your async component
import HomePageSkeleton from "@/components/skeletons/ecom/HomePageSkeleton";

export default function HomePage() {
  return (
    <Suspense fallback={<HomePageSkeleton />}>
      <HomePageContent />
    </Suspense>
  );
}
```

## Specific Integration Examples

### Ecommerce Pages

| Page           | Skeleton Component       | Path                                               |
| -------------- | ------------------------ | -------------------------------------------------- |
| Home           | `HomePageSkeleton`       | `components/skeletons/ecom/HomePageSkeleton`       |
| Product List   | `ProductListingSkeleton` | `components/skeletons/ecom/ProductListingSkeleton` |
| Product Detail | `ProductDetailSkeleton`  | `components/skeletons/ecom/ProductDetailSkeleton`  |
| Cart           | `CartPageSkeleton`       | `components/skeletons/ecom/CartPageSkeleton`       |
| Checkout       | `CheckoutPageSkeleton`   | `components/skeletons/ecom/CheckoutPageSkeleton`   |

### Vendor Dashboard

| Page      | Skeleton Component          | Path                                                    |
| --------- | --------------------------- | ------------------------------------------------------- |
| Dashboard | `VendorDashboardSkeleton`   | `components/skeletons/vendor/VendorDashboardSkeleton`   |
| Products  | `VendorProductListSkeleton` | `components/skeletons/vendor/VendorProductListSkeleton` |
| Orders    | `VendorOrdersSkeleton`      | `components/skeletons/vendor/VendorOrdersSkeleton`      |

### Admin Dashboard

| Page      | Skeleton Component       | Path                                                |
| --------- | ------------------------ | --------------------------------------------------- |
| Dashboard | `AdminDashboardSkeleton` | `components/skeletons/admin/AdminDashboardSkeleton` |
| Analytics | `AdminAnalyticsSkeleton` | `components/skeletons/admin/AdminAnalyticsSkeleton` |
| Users     | `AdminCustomersSkeleton` | `components/skeletons/admin/AdminCustomersSkeleton` |

## Tips

- **Layout Consistency**: Ensure the skeleton is wrapped in the same layout containers (e.g., `container`, `px-4`) as your actual page content to avoid jumps when switching states.
- **Partial Loading**: For pages where only a section loads dynamically (e.g., a product grid), you can use shared primitives like `ProductCardSkeleton` directly within that section instead of a full page skeleton.
