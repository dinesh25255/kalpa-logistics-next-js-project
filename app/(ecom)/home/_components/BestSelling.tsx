"use client";
import { motion } from "framer-motion";
import ProductCard from "@/components/shared/ProductCard";
import { Button } from "@/components/ui/button";
import { NavLink } from "@/components/shared/NavLink";
import { bestSellingProducts } from "@/lib/constants";

const BestSellings = () => {
  return (
    <section className="py-16">
      <div className="container mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-8 flex items-center sm:items-end justify-between"
        >
          <div>
            <h2 className="text-3xl font-bold text-foreground mb-2">
              Best Sellings
            </h2>
            <p className="text-muted-foreground">
              Shop our most popular products loved by customers
            </p>
          </div>
          <NavLink to="/category/best-sellers">
            <Button
              variant="default"
              size={"sm"}
              className="hover-scale bg-orange-500 hover:bg-orange-600"
            >
              Top 18
            </Button>
          </NavLink>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-3 lg:grid-cols-5 gap-6">
          {bestSellingProducts.map((product, index) => (
            <motion.div
              key={product.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.05 }}
            >
              <ProductCard {...product} />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default BestSellings;
