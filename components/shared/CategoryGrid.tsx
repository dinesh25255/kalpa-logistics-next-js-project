"use client";
import { motion } from "framer-motion";
import {
  Utensils,
  Baby,
  Watch,
  Glasses,
  Gem,
  Smartphone,
  Heart,
  ShoppingBag,
} from "lucide-react";
import { Card } from "@/components/ui/card";

const categories = [
  { id: "kitchen", name: "Kitchen Appliances", icon: Utensils, count: 245 },
  { id: "baby", name: "Kids & Baby", icon: Baby, count: 180 },
  { id: "watches", name: "Watches", icon: Watch, count: 120 },
  { id: "sunglasses", name: "Sunglasses", icon: Glasses, count: 95 },
  { id: "jewelry", name: "Jewelry", icon: Gem, count: 310 },
  { id: "mobile", name: "Mobile Accessories", icon: Smartphone, count: 420 },
  { id: "beauty", name: "Health & Beauty", icon: Heart, count: 280 },
  { id: "bags", name: "Women's Bags", icon: ShoppingBag, count: 150 },
];

const CategoryGrid = () => {
  return (
    <section className="py-16 bg-muted/30">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-8"
        >
          <h2 className="text-3xl font-bold text-foreground mb-2">
            Shop by Category
          </h2>
          <p className="text-muted-foreground">
            Explore our diverse range of products
          </p>
        </motion.div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {categories.map((category, index) => (
            <motion.div
              key={category.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.05 }}
            >
              <Card className="p-6 hover:shadow-md transition-all cursor-pointer group">
                <motion.div
                  className="flex flex-col items-center text-center"
                  whileHover={{ scale: 1.05 }}
                >
                  <div className="p-4 rounded-full bg-primary/10 group-hover:bg-primary/20 transition-colors mb-4">
                    <category.icon className="h-8 w-8 text-primary" />
                  </div>
                  <h3 className="font-semibold text-foreground mb-1">
                    {category.name}
                  </h3>
                  <p className="text-sm text-muted-foreground">
                    {category.count} Products
                  </p>
                </motion.div>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default CategoryGrid;
