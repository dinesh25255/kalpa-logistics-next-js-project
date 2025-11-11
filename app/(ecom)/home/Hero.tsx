"use client";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { ShoppingBag, Store, Shield, Truck, CreditCard } from "lucide-react";
import images from "@/config/image.config";

const Hero = () => {
  const benefits = [
    { icon: Shield, label: "Authentic Sellers" },
    { icon: Truck, label: "Local Delivery" },
    { icon: CreditCard, label: "Secure Payments" },
  ];

  return (
    <section className="relative overflow-hidden">
      {/* Main Hero */}
      <div className="relative h-[500px] bg-linear-to-r from-primary/10 to-secondary/10">
        <motion.div
          className="absolute inset-0"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8 }}
        >
          <img
            src={images.HeroBanner}
            alt="Shop Local Products"
            className="w-full h-full object-cover opacity-90"
          />
          <div className="absolute inset-0 bg-linear-to-r from-primary/80 to-transparent" />
        </motion.div>

        <div className="container mx-auto h-full px-4 relative z-10">
          <div className="flex flex-col justify-center h-full max-w-xl">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2, duration: 0.6 }}
            >
              <h1 className="text-5xl font-bold text-white mb-4">
                Shop Local, Support Nepali Sellers
              </h1>
              <p className="text-xl text-white/90 mb-8">
                Discover authentic products from trusted local vendors and
                influencers
              </p>
              <div className="flex gap-4">
                <Button
                  size="lg"
                  className="bg-secondary hover:bg-secondary/90"
                >
                  <ShoppingBag className="mr-2 h-5 w-5" />
                  Shop Local
                </Button>
                <Button
                  size="lg"
                  variant="outline"
                  className="bg-white/10 text-white border-white hover:bg-white/20"
                >
                  <Store className="mr-2 h-5 w-5" />
                  Sell on Kalpamart
                </Button>
              </div>
            </motion.div>
          </div>
        </div>
      </div>

      {/* Benefits Bar */}
      <motion.div
        className="bg-card border-y border-border py-6"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
      >
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {benefits.map((benefit, index) => (
              <motion.div
                key={benefit.label}
                className="flex items-center justify-center gap-3"
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.5 + index * 0.1 }}
              >
                <div className="p-3 rounded-full bg-primary/10">
                  <benefit.icon className="h-6 w-6 text-primary" />
                </div>
                <span className="font-medium text-foreground">
                  {benefit.label}
                </span>
              </motion.div>
            ))}
          </div>
        </div>
      </motion.div>
    </section>
  );
};

export default Hero;
