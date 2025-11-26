"use client";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Store, TrendingUp, Users, DollarSign } from "lucide-react";
import { useRouter } from "next/navigation";

const BecomeVendor = () => {
  const navigate = useRouter();

  const benefits = [
    {
      icon: Store,
      title: "Your Own Storefront",
      description: "Create your branded store with customizable themes",
    },
    {
      icon: TrendingUp,
      title: "Reach Thousands",
      description: "Access to 50,000+ active shoppers across Nepal",
    },
    {
      icon: Users,
      title: "Social Selling",
      description: "Leverage stories and live features to boost sales",
    },
    {
      icon: DollarSign,
      title: "Low Commission",
      description: "Keep more of what you earn with our competitive rates",
    },
  ];

  return (
    <main className="container mx-auto px-4 py-12">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="max-w-4xl mx-auto text-center"
      >
        <h1 className="text-5xl font-bold mb-6">Become a Vendor</h1>
        <p className="text-xl text-muted-foreground mb-12">
          Join thousands of successful vendors selling on Kalpamart
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
          {benefits.map((benefit, index) => (
            <motion.div
              key={benefit.title}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              className="p-6 bg-card border border-border rounded-xl text-left"
            >
              <benefit.icon className="h-12 w-12 text-primary mb-4" />
              <h3 className="text-xl font-bold mb-2">{benefit.title}</h3>
              <p className="text-muted-foreground">{benefit.description}</p>
            </motion.div>
          ))}
        </div>

        <Button
          size="lg"
          onClick={() => navigate.push("/vendor-signup")}
          className="bg-orange-500 hover:bg-orange-600"
        >
          Start Selling Now
        </Button>
      </motion.div>
    </main>
  );
};

export default BecomeVendor;
