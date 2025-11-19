"use client";
import { motion } from "framer-motion";
import ProductCard from "@/components/shared/ProductCard";
import { Button } from "@/components/ui/button";
import { ArrowDown } from "lucide-react";
import { useState } from "react";
import { DummyProducts } from "@/lib/constants";

const ProductGrid = () => {
  const [visibleCount, setVisibleCount] = useState(10);

  const visibleProducts = DummyProducts.slice(0, visibleCount);

  const handleSeeMore = () => {
    setVisibleCount((prev) => Math.min(prev + 10, DummyProducts.length));
  };

  return (
    <section className="py-8 bg-background">
      <div className="container mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-8"
        >
          <div className="flex items-end justify-between mb-8">
            <div>
              <h2 className="text-3xl font-bold text-foreground mb-2">
                New Arrivals
              </h2>
              <p className="text-muted-foreground">
                Discover the latest products from local sellers
              </p>
            </div>
          </div>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-3 lg:grid-cols-5 gap-4">
          {visibleProducts.map((product, index) => (
            <ProductCard key={index} {...product} />
          ))}
        </div>
        {visibleCount < DummyProducts.length && (
          <div className="flex justify-center mt-8">
            <Button
              variant={"outline"}
              className="w-fit border-orange-500 hover:bg-amber-50"
              onClick={handleSeeMore}
            >
              <span>See More</span>
              <ArrowDown className="ml-2 h-4 w-4 text-orange-500" />
            </Button>
          </div>
        )}
      </div>
    </section>
  );
};

export default ProductGrid;
