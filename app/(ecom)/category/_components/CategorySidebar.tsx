"use client";
import { useState } from "react";
import { ChevronDown, ChevronRight } from "lucide-react";
import { cn } from "@/lib/utils";
import { NavLink } from "@/components/shared/NavLink";

interface SubCategory {
  id: string;
  name: string;
  slug: string;
}

interface Category {
  id: string;
  name: string;
  slug: string;
  subcategories?: SubCategory[];
}

const categories: Category[] = [
  {
    id: "kitchen",
    name: "Kitchen Appliances",
    slug: "kitchen-appliances",
    subcategories: [
      { id: "cookware", name: "Cookware", slug: "cookware" },
      { id: "cutlery", name: "Cutlery", slug: "cutlery" },
      { id: "storage", name: "Storage", slug: "storage" },
    ],
  },
  {
    id: "baby",
    name: "Kids & Baby",
    slug: "kids-baby",
    subcategories: [
      { id: "toys", name: "Toys", slug: "toys" },
      { id: "clothing", name: "Baby Clothing", slug: "baby-clothing" },
      { id: "accessories", name: "Accessories", slug: "baby-accessories" },
    ],
  },
  {
    id: "watches",
    name: "Watches",
    slug: "watches",
    subcategories: [
      { id: "men-watches", name: "Men's Watches", slug: "men-watches" },
      { id: "women-watches", name: "Women's Watches", slug: "women-watches" },
      { id: "smart-watches", name: "Smart Watches", slug: "smart-watches" },
    ],
  },
  {
    id: "sunglasses",
    name: "Sunglasses",
    slug: "sunglasses",
    subcategories: [
      {
        id: "men-sunglasses",
        name: "Men's Sunglasses",
        slug: "men-sunglasses",
      },
      {
        id: "women-sunglasses",
        name: "Women's Sunglasses",
        slug: "women-sunglasses",
      },
      {
        id: "sports-sunglasses",
        name: "Sports Sunglasses",
        slug: "sports-sunglasses",
      },
    ],
  },
  {
    id: "jewelry",
    name: "Jewelry",
    slug: "jewelry",
    subcategories: [
      { id: "necklaces", name: "Necklaces", slug: "necklaces" },
      { id: "rings", name: "Rings", slug: "rings" },
      { id: "earrings", name: "Earrings", slug: "earrings" },
    ],
  },
  {
    id: "mobile",
    name: "Mobile Accessories",
    slug: "mobile-accessories",
    subcategories: [
      { id: "cases", name: "Phone Cases", slug: "phone-cases" },
      { id: "chargers", name: "Chargers", slug: "chargers" },
      { id: "headphones", name: "Headphones", slug: "headphones" },
    ],
  },
  {
    id: "beauty",
    name: "Health & Beauty",
    slug: "health-beauty",
    subcategories: [
      { id: "skincare", name: "Skincare", slug: "skincare" },
      { id: "makeup", name: "Makeup", slug: "makeup" },
      { id: "haircare", name: "Haircare", slug: "haircare" },
    ],
  },
  {
    id: "bags",
    name: "Women's Bags",
    slug: "womens-bags",
    subcategories: [
      { id: "handbags", name: "Handbags", slug: "handbags" },
      { id: "backpacks", name: "Backpacks", slug: "backpacks" },
      { id: "clutches", name: "Clutches", slug: "clutches" },
    ],
  },
];

interface CategorySidebarProps {
  activeCategory?: string;
}

const CategorySidebar = ({ activeCategory }: CategorySidebarProps) => {
  const [expandedCategories, setExpandedCategories] = useState<string[]>([
    activeCategory || "",
  ]);

  const toggleCategory = (categoryId: string) => {
    setExpandedCategories((prev) =>
      prev.includes(categoryId)
        ? prev.filter((id) => id !== categoryId)
        : [...prev, categoryId]
    );
  };

  return (
    <aside className="w-full lg:w-72 bg-card rounded-lg border p-4 sticky top-4 h-fit">
      <h2 className="text-lg font-semibold text-foreground mb-4">Categories</h2>
      <nav className="space-y-1">
        {categories.map((category) => {
          const isExpanded = expandedCategories.includes(category.id);
          const isActive = activeCategory === category.slug;

          return (
            <div key={category.id} className="space-y-1">
              <button
                onClick={() => toggleCategory(category.id)}
                className={cn(
                  "w-full flex items-center justify-between px-3 py-2 text-sm rounded-md transition-colors",
                  isActive
                    ? "bg-primary/10 text-primary font-medium"
                    : "text-foreground hover:bg-muted"
                )}
              >
                <NavLink
                  to={`/category/${category.slug}`}
                  className="flex-1 text-left"
                  //   onClick={(e) => e.stopPropagation()}
                >
                  {category.name}
                </NavLink>
                {category.subcategories &&
                  category.subcategories.length > 0 &&
                  (isExpanded ? (
                    <ChevronDown className="h-4 w-4 ml-2" />
                  ) : (
                    <ChevronRight className="h-4 w-4 ml-2" />
                  ))}
              </button>

              {category.subcategories && isExpanded && (
                <div className="ml-4 space-y-1 border-l-2 border-border pl-3">
                  {category.subcategories.map((sub) => (
                    <NavLink
                      key={sub.id}
                      to={`/category/${category.slug}/${sub.slug}`}
                      className="block px-3 py-2 text-sm text-muted-foreground hover:text-foreground hover:bg-muted rounded-md transition-colors"
                      activeClassName="text-primary font-medium bg-primary/10"
                    >
                      {sub.name}
                    </NavLink>
                  ))}
                </div>
              )}
            </div>
          );
        })}
      </nav>
    </aside>
  );
};

export default CategorySidebar;
