"use client";
import { ChevronRight } from "lucide-react";
import { NavLink } from "@/components/shared/NavLink";
import { useParams } from "next/navigation";
import ProductCard from "@/components/shared/ProductCard";
import CategorySidebar from "./_components/CategorySidebar";

// Mock data - replace with real data from Supabase
const products = [
  {
    id: "1",
    name: "Premium Wireless Headphones",
    price: 2999,
    originalPrice: 4999,
    image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500",
    category: "mobile-accessories",
    rating: 4.5,
    reviews: 128,
    vendor: "TechStore",
  },
  {
    id: "2",
    name: "Smart Watch Pro",
    price: 8999,
    originalPrice: 12999,
    image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=500",
    category: "watches",
    rating: 4.8,
    reviews: 245,
    vendor: "TimeHub",
  },
  {
    id: "3",
    name: "Designer Sunglasses",
    price: 1999,
    originalPrice: 3499,
    image: "https://images.unsplash.com/photo-1572635196237-14b3f281503f?w=500",
    category: "sunglasses",
    rating: 4.3,
    reviews: 89,
    vendor: "StyleOptics",
  },
  {
    id: "4",
    name: "Elegant Gold Necklace",
    price: 15999,
    originalPrice: 22999,
    image: "https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?w=500",
    category: "jewelry",
    rating: 4.9,
    reviews: 156,
    vendor: "LuxeJewels",
  },
  {
    id: "5",
    name: "Leather Handbag",
    price: 3499,
    originalPrice: 5999,
    image: "https://images.unsplash.com/photo-1584917865442-de89df76afd3?w=500",
    category: "womens-bags",
    rating: 4.6,
    reviews: 203,
    vendor: "BagBoutique",
  },
  {
    id: "6",
    name: "Kitchen Blender Pro",
    price: 4999,
    originalPrice: 7999,
    image: "https://images.unsplash.com/photo-1585515320310-259814833e62?w=500",
    category: "kitchen-appliances",
    rating: 4.7,
    reviews: 167,
    vendor: "HomeEssentials",
  },
  {
    id: "7",
    name: "Kids Learning Tablet",
    price: 6999,
    originalPrice: 9999,
    image: "https://images.unsplash.com/photo-1544816155-12df9643f363?w=500",
    category: "kids-baby",
    rating: 4.4,
    reviews: 92,
    vendor: "KidsWorld",
  },
  {
    id: "8",
    name: "Organic Skincare Set",
    price: 2499,
    originalPrice: 3999,
    image: "https://images.unsplash.com/photo-1556229010-6c3f2c9ca5f8?w=500",
    category: "health-beauty",
    rating: 4.8,
    reviews: 312,
    vendor: "BeautyNaturals",
  },
];

const getCategoryName = (slug: string) => {
  const categoryMap: Record<string, string> = {
    "kitchen-appliances": "Kitchen Appliances",
    "kids-baby": "Kids & Baby",
    watches: "Watches",
    sunglasses: "Sunglasses",
    jewelry: "Jewelry",
    "mobile-accessories": "Mobile Accessories",
    "health-beauty": "Health & Beauty",
    "womens-bags": "Women's Bags",
  };
  return categoryMap[slug] || slug;
};

const Category = () => {
  const { category, subcategory } = useParams<{
    category: string;
    subcategory?: string;
  }>();
  const categoryName = getCategoryName(category || "");
  const subcategoryName = subcategory ? getCategoryName(subcategory) : "";

  // Filter products by category - replace with real filtering
  const filteredProducts = products.filter((p) => p.category === category);

  return (
    <main className="container mx-auto px-4 py-8">
      {/* Breadcrumb */}
      <nav className="flex items-center gap-2 text-sm text-muted-foreground mb-6">
        <NavLink to="/" className="hover:text-foreground transition-colors">
          Home
        </NavLink>
        <ChevronRight className="h-4 w-4" />
        <NavLink
          to={`/category/${category}`}
          className="hover:text-foreground transition-colors"
        >
          {categoryName}
        </NavLink>
        {subcategoryName && (
          <>
            <ChevronRight className="h-4 w-4" />
            <span className="text-foreground font-medium">
              {subcategoryName}
            </span>
          </>
        )}
      </nav>

      <div className="flex flex-col lg:flex-row gap-6">
        {/* Sidebar */}
        <CategorySidebar activeCategory={category} />

        {/* Main Content */}
        <div className="flex-1">
          {/* Category Header */}
          <div className="mb-6">
            <h1 className="text-3xl font-bold text-foreground mb-2">
              {subcategoryName || categoryName}
            </h1>
            <p className="text-muted-foreground">
              {filteredProducts.length} products found
            </p>
          </div>

          {/* Sort & Filter Bar */}
          <div className="flex flex-wrap items-center justify-between gap-4 mb-6 p-4 bg-card rounded-lg border">
            <div className="flex items-center gap-2">
              <span className="text-sm text-muted-foreground">Sort by:</span>
              <select className="px-3 py-1.5 text-sm bg-background border rounded-md focus:outline-none focus:ring-2 focus:ring-primary">
                <option>Popularity</option>
                <option>Price: Low to High</option>
                <option>Price: High to Low</option>
                <option>Newest First</option>
                <option>Rating</option>
              </select>
            </div>

            <div className="flex items-center gap-4">
              <label className="flex items-center gap-2 text-sm">
                <input type="checkbox" className="rounded" />
                <span className="text-muted-foreground">In Stock Only</span>
              </label>
              <label className="flex items-center gap-2 text-sm">
                <input type="checkbox" className="rounded" />
                <span className="text-muted-foreground">On Sale</span>
              </label>
            </div>
          </div>

          {/* Products Grid */}
          {filteredProducts.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {filteredProducts.map((product) => (
                <ProductCard key={product.id} {...product} />
              ))}
            </div>
          ) : (
            <div className="text-center py-16">
              <p className="text-muted-foreground text-lg">
                No products found in this category.
              </p>
              <NavLink
                to="/"
                className="inline-block mt-4 text-primary hover:underline"
              >
                Browse all products
              </NavLink>
            </div>
          )}
        </div>
      </div>
    </main>
  );
};

export default Category;
