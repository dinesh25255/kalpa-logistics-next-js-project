"use client";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { ShoppingBag, Store, Shield, Truck, CreditCard } from "lucide-react";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
// import { useEffect } from "react";
import Autoplay from "embla-carousel-autoplay";
import images from "@/config/image.config";

const Hero = () => {
  const benefits = [
    { icon: Shield, label: "Authentic Sellers" },
    { icon: Truck, label: "Local Delivery" },
    { icon: CreditCard, label: "Secure Payments" },
  ];

  const slides = [
    {
      image: images.HeroBanner,
      title: "Shop Local, Support Nepali Sellers",
      subtitle:
        "Discover authentic products from trusted local vendors and influencers",
    },
    {
      image: images.HeroBanner,
      title: "Traditional Crafts, Modern Platform",
      subtitle: "Explore handmade treasures from artisans across Nepal",
    },
    {
      image: images.HeroBanner,
      title: "Connect with Local Entrepreneurs",
      subtitle:
        "Support Nepali businesses and influencers building their dreams",
    },
    {
      image: images.HeroBanner,
      title: "Quality Products, Secure Shopping",
      subtitle: "Shop with confidence - verified sellers, authentic products",
    },
  ];

  return (
    <section className="relative overflow-hidden mt-4 rounded-lg shadow">
      {/* Main Hero Carousel */}
      <Carousel
        opts={{
          align: "start",
          loop: true,
        }}
        plugins={[
          Autoplay({
            delay: 5000,
          }),
        ]}
        className="w-full"
      >
        <CarouselContent>
          {slides.map((slide, index) => (
            <CarouselItem key={index}>
              <div className="relative h-[500px] bg-linear-to-r from-primary/10 to-secondary/10 dark:bg-none">
                <motion.div
                  className="absolute inset-0"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ duration: 0.8 }}
                >
                  <img
                    src={slide.image}
                    alt={slide.title}
                    className="w-full h-full object-cover opacity-90"
                  />
                  <div className="absolute inset-0 bg-linear-to-r from-primary/80 to-transparent dark:bg-none" />
                </motion.div>

                <div className="container mx-auto h-full px-4 relative z-10">
                  <div className="flex flex-col justify-end  pb-4 md:pb-10 h-full max-w-xl px-4 sm:px-8 lg:px-16">
                    <motion.div
                      initial={{ opacity: 0, y: 30 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.2, duration: 0.6 }}
                      key={index}
                      className="flex flex-col gap-2 sm:gap-4 md:gap-8"
                    >
                      <h1 className="text-xl sm:text-2xl md:text-3xl lg:text-5xl font-bold text-white md:leading-14">
                        {slide.title}
                      </h1>
                      <p className="text-sm sm:text-lg md:text-xl text-white/90">
                        {slide.subtitle}
                      </p>
                      <div className="flex gap-4 flex-wrap">
                        <Button
                          size="lg"
                          className="bg-orange-500 hover:bg-orange-600 flex items-center space-x-1"
                        >
                          <ShoppingBag className="mr-2 h-5 w-5" />
                          <span>Shop Local</span>
                        </Button>
                        <Button
                          size="lg"
                          variant="outline"
                          className="border-orange-500 text-white bg-transparent hover:bg-white/5 hover:text-white dark:bg-orange-500 dark:text-muted dark:hover:bg-orange-600"
                        >
                          <Store className="mr-2 h-5 w-5" />
                          Sell on Kalpamart
                        </Button>
                      </div>
                    </motion.div>
                  </div>
                </div>
              </div>
            </CarouselItem>
          ))}
        </CarouselContent>
        <CarouselPrevious className="left-4 bg-white/20 border-white/40 text-white hover:bg-white/30" />
        <CarouselNext className="right-4 bg-white/20 border-white/40 text-white hover:bg-white/30" />
      </Carousel>

      {/* Benefits Bar */}
      <motion.div
        className="bg-card border-y border-border py-6"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
      >
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-3 gap-8">
            {benefits.map((benefit, index) => (
              <motion.div
                key={benefit.label}
                className="flex items-center flex-row md:flex-col justify-around md:justify-center gap-3"
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.5 + index * 0.1 }}
              >
                <div className="p-3 rounded-full bg-primary/10">
                  <benefit.icon className="h-6 w-6 text-primary" />
                </div>
                <span className="font-medium text-foreground hidden md:inline">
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
