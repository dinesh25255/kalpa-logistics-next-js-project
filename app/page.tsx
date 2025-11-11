import Footer from "@/components/layout/Footer";
import Header from "@/components/layout/Header";
import Hero from "./(ecom)/home/Hero";
import CategoryGrid from "@/components/shared/CategoryGrid";
import ProductGrid from "@/components/shared/ProductGrid";
import ReduxProvider from "@/providers/ReduxProvider";

const page = () => {
  return (
    <ReduxProvider>
      <div className="min-h-screen bg-background">
        <Header />
        <main>
          <Hero />
          <CategoryGrid />
          <ProductGrid />
        </main>
        <Footer />
      </div>
    </ReduxProvider>
  );
};

export default page;
