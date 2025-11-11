"use client";
import { AboutPageData } from "@/lib/constants";
import { motion } from "framer-motion";
import { Users, TrendingUp, Award, Heart } from "lucide-react";

const About = () => {
  const { about, activeUsers, customers, products, verifiedVendors } =
    AboutPageData;
  const stats = [
    { icon: Users, label: "Active Users", value: activeUsers },
    { icon: TrendingUp, label: "Products Listed", value: products },
    { icon: Award, label: "Verified Vendors", value: verifiedVendors },
    { icon: Heart, label: "Happy Customers", value: customers },
  ];

  return (
    <main className="container mx-auto px-4 py-12">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="max-w-4xl mx-auto"
      >
        <h1 className="text-4xl font-bold mb-6">About Kalpamart</h1>

        <div className="prose max-w-none mb-12">
          {about.map((item, index) => (
            <p key={index} className="text-lg text-muted-foreground mb-4">
              {item}
            </p>
          ))}
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-12">
          {stats.map((stat, index) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              className="text-center p-6 bg-card border border-border rounded-xl"
            >
              <stat.icon className="h-8 w-8 mx-auto mb-3 text-primary" />
              <div className="text-3xl font-bold mb-1">{stat.value}</div>
              <div className="text-sm text-muted-foreground">{stat.label}</div>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </main>
  );
};

export default About;
