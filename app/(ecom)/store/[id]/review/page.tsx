"use client";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowLeft,
  Star,
  Camera,
  X,
  Upload,
  Sparkles,
  Loader2,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { mockVendor, mockProducts } from "../../data/mockdata";
import { useParams } from "next/navigation";
import Link from "next/link";
import { toast } from "sonner";
import { useRouter } from "next/navigation";

const WriteReview = () => {
  const router = useRouter();
  const { id } = useParams();
  const [rating, setRating] = useState(0);
  const [hoverRating, setHoverRating] = useState(0);
  const [title, setTitle] = useState("");
  const [comment, setComment] = useState("");
  const [selectedProduct, setSelectedProduct] = useState("");
  const [images, setImages] = useState<string[]>([]);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (files && files.length > 0) {
      const newImages = Array.from(files).map((file) =>
        URL.createObjectURL(file)
      );
      setImages((prev) => [...prev, ...newImages].slice(0, 5));
    }
  };

  const removeImage = (index: number) => {
    setImages((prev) => prev.filter((_, i) => i !== index));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (rating === 0) {
      toast.error("Rating Required", {
        description: "Please select a star rating.",
      });
      return;
    }

    if (!comment.trim()) {
      toast.error("Review Required", {
        description: "Please write your review.",
      });
      return;
    }

    setIsSubmitting(true);

    await new Promise((resolve) => setTimeout(resolve, 1500));

    toast.success("Review Submitted!", {
      description: "Thank you for your feedback.",
      icon: <Sparkles className="h-4 w-4" />,
    });

    setIsSubmitting(false);
    router.push(`/store/${id || mockVendor.id}`);
  };

  const ratingLabels = ["Poor", "Fair", "Good", "Very Good", "Excellent"];

  return (
    <div className="min-h-screen bg-background">
      {/* Header - Sticky */}
      <motion.header
        initial={{ y: -20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        className="border-b bg-card/60 backdrop-blur-md shadow-sm sticky top-28 z-100"
      >
        <div className="max-w-3xl mx-auto px-4 sm:px-6 py-3 sm:py-4">
          <div className="flex items-center gap-3">
            <Link href={`/store/${id || mockVendor.id}`}>
              <Button variant="ghost" size="icon" className="h-9 w-9">
                <ArrowLeft className="h-5 w-5" />
              </Button>
            </Link>
            <div>
              <h1 className="text-base sm:text-lg font-semibold">
                Write a Review
              </h1>
              <p className="text-xs text-muted-foreground hidden sm:block">
                Share your experience
              </p>
            </div>
          </div>
        </div>
      </motion.header>

      {/* Form */}
      <div className="max-w-3xl mx-auto px-4 sm:px-6 py-6 sm:py-8">
        <motion.form
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          onSubmit={handleSubmit}
          className="space-y-6 sm:space-y-8"
        >
          {/* Vendor Info */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.2 }}
            className="flex items-center gap-3 sm:gap-4 p-4 sm:p-5 rounded-xl bg-linear-to-br from-card to-muted/20 border shadow-sm"
          >
            <img
              src={mockVendor.logo}
              alt={mockVendor.name}
              className="w-12 h-12 sm:w-16 sm:h-16 rounded-full object-cover ring-2 ring-background shadow-md"
            />
            <div className="min-w-0">
              <h2 className="font-semibold text-sm sm:text-base truncate">
                {mockVendor.name}
              </h2>
              <p className="text-xs sm:text-sm text-muted-foreground">
                Share your experience with this store
              </p>
            </div>
          </motion.div>

          {/* Product Selection */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.3 }}
            className="space-y-2 sm:space-y-3"
          >
            <Label htmlFor="product" className="text-sm sm:text-base">
              Product Purchased{" "}
              <span className="text-muted-foreground">(Optional)</span>
            </Label>
            <Select value={selectedProduct} onValueChange={setSelectedProduct}>
              <SelectTrigger className="h-10 sm:h-11">
                <SelectValue placeholder="Select a product you purchased" />
              </SelectTrigger>
              <SelectContent>
                {mockProducts.map((product) => (
                  <SelectItem key={product.id} value={product.id}>
                    {product.name}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </motion.div>

          {/* Rating */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.4 }}
            className="space-y-2 sm:space-y-3"
          >
            <Label className="text-sm sm:text-base">
              Your Rating <span className="text-destructive">*</span>
            </Label>
            <div className="flex flex-col items-center gap-3 sm:gap-4 p-5 sm:p-6 rounded-xl bg-linear-to-br from-muted/50 to-muted/20 border">
              <div className="flex gap-1 sm:gap-2">
                {[1, 2, 3, 4, 5].map((star) => (
                  <motion.button
                    key={star}
                    type="button"
                    onClick={() => setRating(star)}
                    onMouseEnter={() => setHoverRating(star)}
                    onMouseLeave={() => setHoverRating(0)}
                    whileHover={{ scale: 1.15 }}
                    whileTap={{ scale: 0.95 }}
                    className="p-0.5 sm:p-1 transition-all"
                  >
                    <Star
                      className={`h-8 w-8 sm:h-10 sm:w-10 transition-all duration-200 ${
                        star <= (hoverRating || rating)
                          ? "fill-orange-500 text-orange-500 drop-shadow-md"
                          : "text-muted-foreground/30"
                      }`}
                    />
                  </motion.button>
                ))}
              </div>
              <AnimatePresence mode="wait">
                {(rating > 0 || hoverRating > 0) && (
                  <motion.p
                    key={hoverRating || rating}
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 10 }}
                    className="text-sm sm:text-base font-semibold text-foreground"
                  >
                    {ratingLabels[(hoverRating || rating) - 1]}
                  </motion.p>
                )}
              </AnimatePresence>
            </div>
          </motion.div>

          {/* Review Title */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.5 }}
            className="space-y-2 sm:space-y-3"
          >
            <Label htmlFor="title" className="text-sm sm:text-base">
              Review Title{" "}
              <span className="text-muted-foreground">(Optional)</span>
            </Label>
            <Input
              id="title"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="Summarize your experience"
              maxLength={100}
              className="h-10 sm:h-11"
            />
          </motion.div>

          {/* Review Comment */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.6 }}
            className="space-y-2 sm:space-y-3"
          >
            <Label htmlFor="comment" className="text-sm sm:text-base">
              Your Review <span className="text-destructive">*</span>
            </Label>
            <Textarea
              id="comment"
              value={comment}
              onChange={(e) => setComment(e.target.value)}
              placeholder="Tell us about your experience with this store. What did you like? What could be improved?"
              rows={6}
              maxLength={1000}
              className="resize-none"
            />
            <p className="text-xs text-muted-foreground text-right">
              {comment.length}/1000 characters
            </p>
          </motion.div>

          {/* Image Upload */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.7 }}
            className="space-y-2 sm:space-y-3"
          >
            <Label className="text-sm sm:text-base">
              Add Photos{" "}
              <span className="text-muted-foreground">(Optional)</span>
            </Label>
            <div className="flex flex-wrap gap-2 sm:gap-3">
              <AnimatePresence>
                {images.map((image, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.8 }}
                    className="relative w-20 h-20 sm:w-24 sm:h-24 rounded-lg overflow-hidden group"
                  >
                    <img
                      src={image}
                      alt=""
                      className="w-full h-full object-cover"
                    />
                    <button
                      type="button"
                      onClick={() => removeImage(index)}
                      className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center"
                    >
                      <X className="h-5 w-5 text-white" />
                    </button>
                  </motion.div>
                ))}
              </AnimatePresence>
              {images.length < 5 && (
                <motion.label
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="w-20 h-20 sm:w-24 sm:h-24 flex flex-col items-center justify-center rounded-lg border-2 border-dashed border-muted-foreground/30 cursor-pointer hover:border-primary hover:bg-muted/50 transition-all"
                >
                  <Camera className="h-6 w-6 sm:h-7 sm:w-7 text-muted-foreground" />
                  <span className="text-[10px] sm:text-xs text-muted-foreground mt-1">
                    Add
                  </span>
                  <input
                    type="file"
                    accept="image/*"
                    multiple
                    onChange={handleImageUpload}
                    className="hidden"
                  />
                </motion.label>
              )}
            </div>
            <p className="text-xs text-muted-foreground">
              You can upload up to 5 images
            </p>
          </motion.div>

          {/* Submit */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.8 }}
            className="flex flex-col sm:flex-row gap-3 pt-4 sm:pt-6"
          >
            <Link href={`/store/${id || mockVendor.id}`} className="flex-1">
              <Button
                type="button"
                variant="outline"
                className="w-full h-11 sm:h-12"
                disabled={isSubmitting}
              >
                Cancel
              </Button>
            </Link>
            <Button
              type="submit"
              className="flex-1 gap-2 h-11 sm:h-12 bg-orange-500 hover:bg-orange-600 dark:bg-orange-900 dark:hover:bg-orange-800 text-white"
              disabled={isSubmitting}
            >
              {isSubmitting ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin" /> Submitting
                </>
              ) : (
                <>
                  <Upload className="h-4 w-4" />
                  Submit Review
                </>
              )}
            </Button>
          </motion.div>
        </motion.form>
      </div>
    </div>
  );
};

export default WriteReview;
