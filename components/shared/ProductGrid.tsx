"use client";
import { motion } from "framer-motion";
import ProductCard from "./ProductCard";

const demoProducts = [
  {
    id: "1",
    name: "Stylish Bodycon Dress for Girls and Women",
    price: 1650,
    image: "https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=500",
    vendor: "Fashion Hub",
    rating: 4,
    tag: "New",
  },
  {
    id: "2",
    name: "Gm 6008 Gemmy Professional Hair Trimmer",
    price: 1000,
    originalPrice: 1500,
    image: "https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?w=500",
    vendor: "Tech Store",
    rating: 5,
  },
  {
    id: "3",
    name: "Three Piece Sexy Swimsuit",
    price: 2050,
    image: "https://images.unsplash.com/photo-1582639510494-c80b5de9f148?w=500",
    vendor: "Summer Collection",
    rating: 4,
    tag: "Hot",
  },
  {
    id: "4",
    name: "Gold Plated Mini Haar For Women",
    price: 1800,
    image: "https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?w=500",
    vendor: "Jewelry Palace",
    rating: 5,
    tag: "Creator",
  },
  {
    id: "5",
    name: "Stainless Steel Chopping Board (15x10 Inch)",
    price: 1150,
    originalPrice: 1580,
    image: "https://images.unsplash.com/photo-1556911220-bff31c812dba?w=500",
    vendor: "Kitchen Pro",
    rating: 4,
  },
  {
    id: "6",
    name: "Adult Split Raincoat Suit Hooded Trousers",
    price: 5500,
    originalPrice: 6000,
    image: "https://images.unsplash.com/photo-1544923408-75c5cef46f14?w=500",
    vendor: "Outdoor Gear",
    rating: 5,
  },
  {
    id: "7",
    name: "Organic Glow Oil for Hair and Skin",
    price: 850,
    image: "https://images.unsplash.com/photo-1608571423902-eed4a5ad8108?w=500",
    vendor: "Beauty Essentials",
    rating: 4,
    tag: "Organic",
  },
  {
    id: "8",
    name: "Hibiscus Face Mask - Natural Results",
    price: 650,
    image: "https://images.unsplash.com/photo-1556228720-195a672e8a03?w=500",
    vendor: "Natural Care",
    rating: 5,
  },
];

const ProductGrid = () => {
  return (
    <section className="py-16 bg-background">
      <div className="container mx-auto px-4">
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

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {demoProducts.map((product) => (
            <ProductCard key={product.id} {...product} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProductGrid;
