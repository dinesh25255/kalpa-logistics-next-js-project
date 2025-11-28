"use client";
import { useState } from "react";
import {
  Plus,
  Edit,
  Trash2,
  GripVertical,
  ChevronRight,
  Loader2,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import { CategoryForm } from "./_components/CategoryForm";
import {
  useGetCategoriesQuery,
  useDeleteCategoryMutation,
  useToggleCategoryStatusMutation,
} from "@/store/api/categoryApi";
import { Category } from "@/types/category";
import { toast } from "sonner";
import { Skeleton } from "@/components/ui/skeleton";

const Categories = () => {
  const { data: categoriesData, isLoading } = useGetCategoriesQuery();
  const [deleteCategory] = useDeleteCategoryMutation();
  const [toggleStatus] = useToggleCategoryStatusMutation();

  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [editingCategory, setEditingCategory] = useState<Category | null>(null);
  const [deleteId, setDeleteId] = useState<string | null>(null);
  const [expandedCategories, setExpandedCategories] = useState<string[]>([]);

  const toggleCategory = (id: string) => {
    setExpandedCategories((prev) =>
      prev.includes(id) ? prev.filter((catId) => catId !== id) : [...prev, id]
    );
  };

  const handleDelete = async () => {
    if (!deleteId) return;
    try {
      await deleteCategory(deleteId).unwrap();
      toast.success("Category deleted successfully");
      setDeleteId(null);
    } catch (error: any) {
      toast.error(error?.data?.message || "Failed to delete category");
    }
  };

  const handleToggleStatus = async (id: string) => {
    try {
      await toggleStatus(id).unwrap();
      toast.success("Category status updated");
    } catch (error: any) {
      toast.error(error?.data?.message || "Failed to update status");
    }
  };

  const handleEdit = (category: Category) => {
    setEditingCategory(category);
    setIsDialogOpen(true);
  };

  const handleCreate = () => {
    setEditingCategory(null);
    setIsDialogOpen(true);
  };

  if (isLoading) {
    return (
      <div className="container mx-auto p-6 space-y-6">
        <div className="flex justify-between items-center">
          <Skeleton className="h-10 w-48" />
          <Skeleton className="h-10 w-32" />
        </div>
        <div className="grid gap-4 md:grid-cols-3">
          <Skeleton className="h-32" />
          <Skeleton className="h-32" />
          <Skeleton className="h-32" />
        </div>
        <Skeleton className="h-[400px]" />
      </div>
    );
  }

  const categories = categoriesData?.data || [];

  // Helper to count all descendants recursively
  const countDescendants = (category: Category): number => {
    if (!category.children || category.children.length === 0) return 0;
    return category.children.reduce(
      (acc, child) => acc + 1 + countDescendants(child),
      0
    );
  };

  // Calculate stats
  const totalCategories = categories.length;
  const totalSubcategories = categories.reduce(
    (acc: number, cat: Category) => acc + countDescendants(cat),
    0
  );
  // Assuming products count is available or we sum it up if provided
  const totalProducts = categories.reduce(
    (acc: number, cat: Category) =>
      acc +
      (cat.products || 0) +
      (cat.children?.reduce(
        (sum: number, sub: Category) => sum + (sub.products || 0),
        0
      ) || 0),
    0
  );

  return (
    <div className="container mx-auto p-6 space-y-6">
      <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div>
          <h1 className="text-3xl font-bold">Categories</h1>
          <p className="text-muted-foreground">
            Manage product categories and subcategories
          </p>
        </div>
        <Button onClick={handleCreate}>
          <Plus className="mr-2 h-4 w-4" />
          Add Category
        </Button>
      </div>

      <div className="grid gap-4 md:grid-cols-3">
        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium">
              Total Categories
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{totalCategories}</div>
            <p className="text-xs text-muted-foreground">Main categories</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium">Subcategories</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{totalSubcategories}</div>
            <p className="text-xs text-muted-foreground">Nested categories</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium">
              Total Products
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{totalProducts}</div>
            <p className="text-xs text-muted-foreground">
              Across all categories
            </p>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>All Categories</CardTitle>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead className="w-12"></TableHead>
                <TableHead className="w-12">SN</TableHead>
                <TableHead>Category</TableHead>
                <TableHead>Slug</TableHead>
                <TableHead>Products</TableHead>
                <TableHead>Status</TableHead>
                <TableHead className="text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {categories.map((category, index) => (
                <CategoryRow
                  key={category._id}
                  category={category}
                  level={0}
                  index={index}
                  expandedCategories={expandedCategories}
                  toggleCategory={toggleCategory}
                  handleEdit={handleEdit}
                  setDeleteId={setDeleteId}
                  handleToggleStatus={handleToggleStatus}
                />
              ))}
              {categories.length === 0 && (
                <TableRow>
                  <TableCell colSpan={6} className="text-center h-24">
                    No categories found.
                  </TableCell>
                </TableRow>
              )}
            </TableBody>
          </Table>
        </CardContent>
      </Card>

      <CategoryForm
        open={isDialogOpen}
        onOpenChange={setIsDialogOpen}
        initialData={editingCategory}
      />

      <AlertDialog
        open={!!deleteId}
        onOpenChange={(open) => !open && setDeleteId(null)}
      >
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Are you sure?</AlertDialogTitle>
            <AlertDialogDescription>
              This action cannot be undone. This will permanently delete the
              category and its subcategories.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancel</AlertDialogCancel>
            <AlertDialogAction
              onClick={handleDelete}
              className="bg-destructive hover:bg-destructive/90"
            >
              Delete
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
};

interface CategoryRowProps {
  category: Category;
  level: number;
  index: number;
  expandedCategories: string[];
  toggleCategory: (id: string) => void;
  handleEdit: (category: Category) => void;
  setDeleteId: (id: string) => void;
  handleToggleStatus: (id: string) => void;
}

const CategoryRow = ({
  category,
  level,
  index,
  expandedCategories,
  toggleCategory,
  handleEdit,
  setDeleteId,
  handleToggleStatus,
}: CategoryRowProps) => {
  const hasChildren = category.children && category.children.length > 0;
  const isExpanded = expandedCategories.includes(category._id);

  // Helper to count all descendants recursively (duplicated here for row access or could be passed down)
  const countDescendants = (cat: Category): number => {
    if (!cat.children || cat.children.length === 0) return 0;
    return cat.children.reduce(
      (acc, child) => acc + 1 + countDescendants(child),
      0
    );
  };

  const descendantsCount = countDescendants(category);
  const showCount = level <= 1 || descendantsCount > 0;

  return (
    <>
      <TableRow className={level > 0 ? "bg-muted/30" : ""}>
        <TableCell>
          <div
            className="flex items-center gap-2"
            style={{ paddingLeft: `${level * 1.5}rem` }}
          >
            {hasChildren ? (
              <Button
                variant="ghost"
                size="icon"
                className="h-6 w-6"
                onClick={() => toggleCategory(category._id)}
              >
                <ChevronRight
                  className={`h-4 w-4 transition-transform ${
                    isExpanded ? "rotate-90" : ""
                  }`}
                />
              </Button>
            ) : (
              <div className="w-6" />
            )}
            <GripVertical className="h-4 w-4 text-muted-foreground" />
          </div>
        </TableCell>
        <TableCell>
          <span className="text-muted-foreground">{index + 1}</span>
        </TableCell>
        <TableCell>
          <div>
            <div className="font-medium">
              {level > 0 && "↳ "} {category.name}{" "}
              {showCount && (
                <span className="text-muted-foreground ml-1">
                  ({descendantsCount})
                </span>
              )}
            </div>
            <div className="text-sm text-muted-foreground">
              {category.description}
            </div>
          </div>
        </TableCell>
        <TableCell>
          <code className="text-xs bg-muted px-2 py-1 rounded">
            {category.slug}
          </code>
        </TableCell>
        <TableCell>{category.products || 0}</TableCell>
        <TableCell>
          <Badge
            variant={category.active ? "default" : "secondary"}
            className="cursor-pointer"
            onClick={() => handleToggleStatus(category._id)}
          >
            {category.active ? "Active" : "Inactive"}
          </Badge>
        </TableCell>
        <TableCell className="text-right">
          <div className="flex justify-end gap-2">
            <Button
              variant="ghost"
              size="icon"
              onClick={() => handleEdit(category)}
            >
              <Edit className="h-4 w-4" />
            </Button>
            <Button
              variant="ghost"
              size="icon"
              className="text-destructive hover:text-destructive"
              onClick={() => setDeleteId(category._id)}
            >
              <Trash2 className="h-4 w-4" />
            </Button>
          </div>
        </TableCell>
      </TableRow>
      {isExpanded &&
        category.children?.map((child, index) => (
          <CategoryRow
            key={child._id}
            category={child}
            level={level + 1}
            index={index}
            expandedCategories={expandedCategories}
            toggleCategory={toggleCategory}
            handleEdit={handleEdit}
            setDeleteId={setDeleteId}
            handleToggleStatus={handleToggleStatus}
          />
        ))}
    </>
  );
};

export default Categories;
