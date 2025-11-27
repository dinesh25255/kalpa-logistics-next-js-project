# Skeleton Components System

This directory contains a comprehensive set of skeleton loader components for the Kalpa Mart application. These components are designed to provide a polished loading state that mirrors the actual UI layout, improving perceived performance and user experience.

## Directory Structure

- **`/shared`**: Reusable primitive skeletons used across multiple pages (e.g., `ProductCardSkeleton`, `TableSkeleton`, `StatsCardSkeleton`).
- **`/ecom`**: Skeletons specific to the Ecommerce Frontend (e.g., `HomePageSkeleton`, `ProductDetailSkeleton`).
- **`/vendor`**: Skeletons specific to the Vendor Dashboard (e.g., `VendorDashboardSkeleton`, `VendorProductCreateSkeleton`).
- **`/admin`**: Skeletons specific to the Admin Dashboard (e.g., `AdminDashboardSkeleton`, `AdminAnalyticsSkeleton`).

## Usage

Import the specific skeleton component you need and conditionally render it while your data is loading.

```tsx
import ProductListingSkeleton from "@/components/skeletons/ecom/ProductListingSkeleton";

export default function ProductListingPage() {
  const { data, isLoading } = useGetProducts();

  if (isLoading) {
    return <ProductListingSkeleton />;
  }

  return <ProductGrid products={data} />;
}
```

## Shared Primitives

These components are the building blocks for page-level skeletons but can also be used individually for smaller loading states.

- `ProductCardSkeleton`: Standard product card placeholder.
- `StatsCardSkeleton`: Dashboard statistic card placeholder.
- `TableSkeleton`: Configurable table placeholder (supports row/column counts).
- `ChartSkeleton`: Placeholder for charts and graphs.
- `FormSkeleton`: Generic form layout placeholder.
- `ListItemSkeleton`: List item with avatar and text.
- `ImageGallerySkeleton`: Product image gallery placeholder.

## Customization

Most page-level skeletons are composed of standard Shadcn UI `Skeleton` components and shared primitives. You can customize them by modifying the structure in the respective file. Shared primitives like `TableSkeleton` accept props for `rowCount` and `columnCount` to adapt to different data shapes.
