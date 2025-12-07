"use client";
import { useState } from "react";

import {
  mockVendor,
  mockProducts,
  mockCollections,
  mockReviews,
  mockPromotions,
  categories,
  ratingBreakdown,
} from "../data/mockdata";
import { HomeSection } from "../_components/sections/HomeSection";
import { ProductsSection } from "../_components/sections/ProductSection";
import { CollectionsSection } from "../_components/sections/CollectionSection";
import { AboutSection } from "../_components/sections/AboutSection";
import { ReviewsSection } from "../_components/sections/ReviewSection";
import { PoliciesSection } from "../_components/sections/PoliciesSection";
import { StoreHeader } from "../_components/StoreHeader";
import { StoreNavigation } from "../_components/StoreNavigation";

const VendorStore = () => {
  const [activeTab, setActiveTab] = useState("home");

  const renderContent = () => {
    switch (activeTab) {
      case "home":
        return (
          <HomeSection
            products={mockProducts}
            collections={mockCollections}
            promotions={mockPromotions}
            onTabChange={setActiveTab}
          />
        );
      case "products":
        return (
          <ProductsSection products={mockProducts} categories={categories} />
        );
      case "collections":
        return <CollectionsSection collections={mockCollections} />;
      case "about":
        return <AboutSection vendor={mockVendor} />;
      case "reviews":
        return (
          <ReviewsSection
            reviews={mockReviews}
            vendor={mockVendor}
            ratingBreakdown={ratingBreakdown}
          />
        );
      case "policies":
        return <PoliciesSection vendor={mockVendor} />;
      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <StoreHeader vendor={mockVendor} />
      <StoreNavigation activeTab={activeTab} onTabChange={setActiveTab} />
      <main className="kalpa-container">{renderContent()}</main>
    </div>
  );
};

export default VendorStore;
