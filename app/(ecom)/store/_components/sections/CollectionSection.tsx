"use client";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { Collection } from "../../types";
import { useState, useEffect } from "react";
import { CollectionGridSkeleton } from "../SkeletonLoaders";
import Link from "next/link";
import { useParams } from "next/navigation";

interface CollectionsSectionProps {
  collections: Collection[];
}

export const CollectionsSection = ({
  collections,
}: CollectionsSectionProps) => {
  const [loading, setLoading] = useState(true);
  const params = useParams();
  const storeId = params?.id;

  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 800);
    return () => clearTimeout(timer);
  }, []);

  if (loading) {
    return (
      <div className="kalpa-section">
        <CollectionGridSkeleton count={6} />
      </div>
    );
  }

  return (
    <div className="kalpa-section">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="mb-8"
      >
        <h2 className="kalpa-heading">Collections</h2>
        <p className="kalpa-subheading">Explore our curated collections</p>
      </motion.div>

      {/* Masonry-style Grid */}
      <div className="columns-1 sm:columns-2 lg:columns-3 gap-4 md:gap-6 space-y-4 md:space-y-6">
        {collections.map((collection, index) => (
          <motion.div
            key={collection.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: index * 0.1 }}
            className="break-inside-avoid"
          >
            <Link href={`/store/${storeId}/collection/${collection.id}`}>
              <div className="group kalpa-card-hover overflow-hidden cursor-pointer">
                <div
                  className={`relative overflow-hidden ${
                    index % 3 === 0
                      ? "aspect-4/5"
                      : index % 3 === 1
                      ? "aspect-square"
                      : "aspect-4/3"
                  }`}
                >
                  <img
                    src={collection.image}
                    alt={collection.name}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-linear-to-t from-foreground/70 via-foreground/20 to-transparent opacity-80 group-hover:opacity-90 transition-opacity" />

                  <div className="absolute bottom-0 left-0 right-0 p-5">
                    <h3 className="font-bold text-primary-foreground text-xl mb-1">
                      {collection.name}
                    </h3>
                    <p className="text-primary-foreground/80 text-sm mb-3">
                      {collection.productCount} Products
                    </p>
                    <div className="flex items-center gap-2 text-primary-foreground text-sm font-medium opacity-0 translate-y-2 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300">
                      <span>Browse Collection</span>
                      <ArrowRight className="w-4 h-4" />
                    </div>
                  </div>
                </div>
              </div>
            </Link>
          </motion.div>
        ))}
      </div>
    </div>
  );
};
