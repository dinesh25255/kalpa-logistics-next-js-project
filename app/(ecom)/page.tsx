import CategoryGrid from "./category/_components/CategoryGrid";
import Hero from "./home/_components/Hero";
import ProductGrid from "@/app/(ecom)/home/_components/ProductGrid";
import CollectionsGrid from "./home/_components/Collection";
import PromotionalBanners from "./home/_components/PromotionalBanner";
import OthersShowcase from "./home/_components/OtherShowCase";
import FeaturedProductsCarousel from "./home/_components/FeaturedProducts";
import BestSellings from "./home/_components/BestSelling";
import CategoryShowcase from "./home/_components/CategoryShowcase";
import { mensClothingProducts } from "@/lib/constants";

const page = () => {
  return (
    <div className="px-4 md:px-8 lg:px-16">
      <Hero />
      <CategoryGrid />
      <ProductGrid />

      <CollectionsGrid />
      <PromotionalBanners />
      <FeaturedProductsCarousel />
      <BestSellings />
      <CategoryShowcase
        title="Men's Clothing & Fashion"
        bannerImage="https://images.unsplash.com/photo-1490578474895-699cd4e2cf59?w=800"
        bannerText="SUMMER FASHION"
        products={mensClothingProducts}
        categoryLink="/category/mens-fashion"
        desc="Trendy and stylish outfits crafted for modern men"
      />
      <OthersShowcase />
    </div>
  );
};

export default page;
