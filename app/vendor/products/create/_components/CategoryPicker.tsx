import React from "react";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { Input } from "@/components/ui/input";
import { Check, ChevronsUpDown, ChevronRight } from "lucide-react";
import { cn } from "@/lib/utils";
import { Category } from "@/types/category";
import { ScrollArea } from "@/components/ui/scroll-area";

interface CategoryPickerProps {
  categories: Category[];
  value: string;
  onChange: (value: string) => void;
  disabled?: boolean;
  error?: string;
}

export const CategoryPicker = ({
  categories,
  value,
  onChange,
  disabled,
  error,
}: CategoryPickerProps) => {
  const [open, setOpen] = React.useState(false);
  const [searchQuery, setSearchQuery] = React.useState("");
  const [selectedCategory, setSelectedCategory] =
    React.useState<Category | null>(null);

  // Get full path for a category
  const getCategoryPath = (categoryId: string, cats: Category[]): string[] => {
    for (const cat of cats) {
      if (cat._id === categoryId) {
        return [cat.name];
      }
      if (cat.children && cat.children.length > 0) {
        const childPath = getCategoryPath(categoryId, cat.children);
        if (childPath.length > 0) {
          return [cat.name, ...childPath];
        }
      }
    }
    return [];
  };

  // Find category by ID
  const findCategoryById = (
    categoryId: string,
    cats: Category[]
  ): Category | null => {
    for (const cat of cats) {
      if (cat._id === categoryId) return cat;
      if (cat.children && cat.children.length > 0) {
        const found = findCategoryById(categoryId, cat.children);
        if (found) return found;
      }
    }
    return null;
  };

  // Filter categories by search
  const filterCategories = (cats: Category[], query: string): Category[] => {
    if (!query) return cats;

    return cats.reduce((filtered: Category[], cat) => {
      const matchesSearch = cat.name
        .toLowerCase()
        .includes(query.toLowerCase());
      const filteredChildren = cat.children
        ? filterCategories(cat.children, query)
        : [];

      if (matchesSearch || filteredChildren.length > 0) {
        filtered.push({
          ...cat,
          children:
            filteredChildren.length > 0 ? filteredChildren : cat.children,
        });
      }

      return filtered;
    }, []);
  };

  React.useEffect(() => {
    if (value) {
      const found = findCategoryById(value, categories);
      setSelectedCategory(found);
    } else {
      setSelectedCategory(null);
    }
  }, [value, categories]);

  const displayValue = selectedCategory
    ? getCategoryPath(selectedCategory._id, categories).join(" > ")
    : "Select category...";

  const filteredCategories = filterCategories(categories, searchQuery);

  // Render category tree
  const renderCategoryTree = (cats: Category[], level: number = 0) => {
    return cats.map((cat) => (
      <div key={cat._id} className="w-full">
        <button
          type="button"
          onClick={() => {
            onChange(cat._id);
            setOpen(false);
            setSearchQuery("");
          }}
          className={cn(
            "w-full flex items-center justify-between px-3 py-2 text-sm rounded-md hover:bg-accent transition-colors",
            value === cat._id && "bg-accent font-medium",
            level === 0 && "font-semibold"
          )}
          style={{ paddingLeft: `${level * 16 + 12}px` }}
        >
          <div className="flex items-center gap-2">
            {level > 0 && (
              <ChevronRight className="h-3 w-3 text-muted-foreground" />
            )}
            <span>{cat.name}</span>
          </div>
          {value === cat._id && <Check className="h-4 w-4" />}
        </button>
        {cat.children && cat.children.length > 0 && (
          <div className="mt-1">
            {renderCategoryTree(cat.children, level + 1)}
          </div>
        )}
      </div>
    ));
  };

  return (
    <div className="space-y-2">
      <Label htmlFor="categories">
        Categories <span className="text-destructive">*</span>
      </Label>
      <Popover open={open} onOpenChange={setOpen}>
        <PopoverTrigger asChild>
          <Button
            variant="outline"
            role="combobox"
            aria-expanded={open}
            className={cn(
              "w-full justify-between",
              !value && "text-muted-foreground",
              error && "border-destructive"
            )}
            disabled={disabled}
          >
            <span className="truncate">{displayValue}</span>
            <ChevronsUpDown className="ml-2 h-4 w-4 shrink-0 opacity-50" />
          </Button>
        </PopoverTrigger>
        <PopoverContent className="w-full p-0" align="start" side="bottom">
          <div
            className="flex flex-col"
            style={{ width: "var(--radix-popover-trigger-width)" }}
          >
            {/* Search Input */}
            <div className="p-3 border-b">
              <Input
                placeholder="Search categories..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="h-9"
              />
            </div>

            {/* Categories Grid */}
            <ScrollArea className="h-[400px]">
              <div className="p-2">
                {filteredCategories.length > 0 ? (
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-1">
                    {filteredCategories.map((parentCat) => (
                      <div key={parentCat._id} className="space-y-1">
                        {renderCategoryTree([parentCat], 0)}
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="py-6 text-center text-sm text-muted-foreground">
                    No categories found.
                  </div>
                )}
              </div>
            </ScrollArea>
          </div>
        </PopoverContent>
      </Popover>
      {selectedCategory && (
        <p className="text-xs text-muted-foreground">
          Selected:{" "}
          {getCategoryPath(selectedCategory._id, categories).join(" > ")}
        </p>
      )}
      {error && <p className="text-sm text-destructive">{error}</p>}
    </div>
  );
};
