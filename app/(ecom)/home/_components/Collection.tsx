"use client";
import { NavLink } from "@/components/shared/NavLink";
import { Card } from "@/components/ui/card";
import { collections } from "@/lib/constants";
import { motion } from "framer-motion";

const CollectionsGrid = () => {
  return (
    <section className="py-16">
      <div className="container mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-8"
        >
          <div className="flex items-end justify-between mb-8">
            <div>
              <h2 className="text-3xl font-bold text-foreground mb-2">
                Collections
              </h2>
              <p className="text-muted-foreground">
                Curated sets of products tailored to your needs and interests
              </p>
            </div>
          </div>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {collections.map((collection, index) => (
            <motion.div
              key={collection.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
            >
              <NavLink to={collection.link}>
                <Card className="overflow-hidden hover:shadow-lg transition-all duration-300 hover:-translate-y-1 cursor-pointer group">
                  <div className="p-0 px-4 flex flex-col gap-3">
                    <div className="flex flex-col items-start gap-1">
                      <h3 className="text-lg font-semibold text-foreground">
                        {collection.title}
                      </h3>
                      <p className="text-muted-foreground">
                        ({collection.productCount} Products)
                      </p>
                    </div>
                    <div className="grid grid-cols-3 gap-3">
                      {collection.images.map((image, idx) => (
                        <div
                          key={idx}
                          className="aspect-square rounded-lg overflow-hidden bg-muted"
                        >
                          <img
                            src={image}
                            alt={`${collection.title} ${idx + 1}`}
                            className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                          />
                        </div>
                      ))}
                    </div>
                  </div>
                </Card>
              </NavLink>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default CollectionsGrid;
