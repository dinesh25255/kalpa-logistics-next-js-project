"use client";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { NavLink } from "@/components/shared/NavLink";
import ProductCard from "@/components/shared/ProductCard";
import { DummyProducts } from "@/lib/constants";
import Image from "next/image";

const OthersShowcase = () => {
  return (
    <section className="py-16 bg-background">
      <div className="container mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-8 flex items-center
           sm:items-end justify-between"
        >
          <div>
            <h2 className="text-3xl font-bold text-foreground mb-2">Others</h2>
            <p className="text-muted-foreground">
              Explore additional products you might love from various categories
            </p>
          </div>
          <NavLink to="/category/sports">
            <Button
              size={"sm"}
              variant="default"
              className="hover-scale bg-orange-500 hover:bg-orange-600"
            >
              Shop More
            </Button>
          </NavLink>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Banner */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="lg:col-span-1"
          >
            <NavLink to="/category/sports">
              <Image
                src="/assets/promotion/banner-2.png"
                alt="banner"
                height={0}
                width={0}
                sizes="100"
                className="w-full h-full object-cover rounded-lg"
              />
            </NavLink>
          </motion.div>

          {/* Products */}
          <div className="lg:col-span-2 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
            {DummyProducts.slice(0, 6).map((product, index) => (
              <motion.div
                key={product.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
              >
                <ProductCard {...product} />
              </motion.div>
            ))}
          </div>
        </div>

        {/* Bottom Product Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6 mt-6">
          {DummyProducts.slice(0, 5).map((product, index) => (
            <motion.div
              key={product.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
            >
              <ProductCard {...product} />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default OthersShowcase;
