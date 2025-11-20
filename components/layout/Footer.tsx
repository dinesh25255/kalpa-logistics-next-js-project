"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { Facebook, Instagram, Twitter, Youtube } from "lucide-react";
import { NavLink } from "../shared/NavLink";
import Image from "next/image";
import images from "@/config/image.config";

const Footer = () => {
  const links = {
    company: [
      { label: "About Us", path: "/about" },
      { label: "Contact", path: "/contact" },
      { label: "Careers", path: "#" },
    ],
    shop: [
      { label: "All Products", path: "/products" },
      { label: "Categories", path: "/categories" },
      { label: "Deals", path: "/deals" },
      { label: "New Arrivals", path: "/#new-arrivals" },
    ],
    support: [
      { label: "FAQ", path: "/faq" },
      { label: "Track Order", path: "/orders" },
      { label: "Returns", path: "#" },
      { label: "Shipping Info", path: "#" },
    ],
    seller: [
      { label: "Sell on Kalpamart", path: "/become-vendor" },
      { label: "Vendor Dashboard", path: "#" },
      { label: "Become Creator", path: "#" },
      { label: "Pricing", path: "#" },
    ],
  };

  const socialLinks = [
    { icon: Facebook, href: "#", label: "Facebook" },
    { icon: Instagram, href: "#", label: "Instagram" },
    { icon: Twitter, href: "#", label: "Twitter" },
    { icon: Youtube, href: "#", label: "YouTube" },
  ];

  return (
    <footer className="bg-card border-t border-border px-4 md:px-8 lg:px-16">
      <div className="container mx-auto py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8">
          {/* Brand */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="lg:col-span-1"
          >
            <NavLink to="/">
              <Image
                src={images.logo}
                alt="Logo"
                height={50}
                width={80}
                objectFit="contain"
              />
            </NavLink>
            <p className="text-muted-foreground my-4">
              Your trusted Nepali social e-commerce marketplace
            </p>
            <div className="flex gap-3">
              {socialLinks.map(({ icon: Icon, href, label }) => (
                <Link
                  key={label}
                  href={href}
                  aria-label={label}
                  className="p-2 rounded-full hover:bg-black/5 transition-colors"
                >
                  <Icon className="h-5 w-5 text-orange-500" />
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
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
