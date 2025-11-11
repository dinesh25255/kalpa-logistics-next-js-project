"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { Facebook, Instagram, Twitter, Youtube } from "lucide-react";

const Footer = () => {
  const links = {
    company: [
      { label: "About Us", path: "/about" },
      { label: "Contact", path: "/contact" },
      { label: "Careers", path: "/careers" },
      { label: "Press", path: "/press" },
    ],
    shop: [
      { label: "All Products", path: "/products" },
      { label: "Categories", path: "/categories" },
      { label: "Deals", path: "/deals" },
      { label: "New Arrivals", path: "/new-arrivals" },
    ],
    support: [
      { label: "Help Center", path: "/help" },
      { label: "Track Order", path: "/orders" },
      { label: "Returns", path: "/returns" },
      { label: "Shipping Info", path: "/shipping" },
    ],
    seller: [
      { label: "Sell on Kalpamart", path: "/become-vendor" },
      { label: "Vendor Dashboard", path: "/vendor-dashboard" },
      { label: "Become Creator", path: "/become-creator" },
      { label: "Pricing", path: "/pricing" },
    ],
  };

  const socialLinks = [
    { icon: Facebook, href: "#", label: "Facebook" },
    { icon: Instagram, href: "#", label: "Instagram" },
    { icon: Twitter, href: "#", label: "Twitter" },
    { icon: Youtube, href: "#", label: "YouTube" },
  ];

  return (
    <footer className="bg-card border-t border-border">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8">
          {/* Brand */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="lg:col-span-1"
          >
            <h3 className="text-2xl font-bold text-primary mb-4">Kalpamart</h3>
            <p className="text-muted-foreground mb-4">
              Your trusted Nepali social e-commerce marketplace
            </p>
            <div className="flex gap-3">
              {socialLinks.map(({ icon: Icon, href, label }) => (
                <Link
                  key={label}
                  href={href}
                  aria-label={label}
                  className="p-2 rounded-full bg-primary/10 hover:bg-primary/20 transition-colors"
                >
                  <Icon className="h-5 w-5 text-primary" />
                </Link>
              ))}
            </div>
          </motion.div>

          {/* Links */}
          {Object.entries(links).map(([category, items], index) => (
            <motion.div
              key={category}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
            >
              <h4 className="font-semibold text-foreground mb-4 capitalize">
                {category}
              </h4>
              <ul className="space-y-2">
                {items.map((item) => (
                  <li key={item.label}>
                    <Link
                      href={item.path}
                      className="text-muted-foreground hover:text-primary transition-colors"
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>

        {/* Bottom Footer */}
        <div className="mt-12 pt-8 border-t border-border text-center text-muted-foreground">
          <p>
            &copy; {new Date().getFullYear()} Kalpamart. All rights reserved.
            Made with ❤️ in Nepal
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
