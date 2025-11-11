// app/page.tsx
import Hero from "./home/Hero";
import CategoryGrid from "@/components/shared/CategoryGrid";
import ProductGrid from "@/components/shared/ProductGrid";

const page = () => {
  return (
    <>
      <Hero />
      <CategoryGrid />
      <ProductGrid />
    </>
  );
};

export default page;
