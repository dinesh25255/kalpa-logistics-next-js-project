import { motion } from "framer-motion";
import {
  Calendar,
  MapPin,
  Phone,
  Mail,
  BadgeCheck,
  Facebook,
  Instagram,
  Youtube,
} from "lucide-react";
import { Vendor } from "../../types";
import Link from "next/link";

interface AboutSectionProps {
  vendor: Vendor;
}

export const AboutSection = ({ vendor }: AboutSectionProps) => {
  const joinDate = new Date(vendor.joinDate);
  const formattedDate = joinDate.toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });

  const socialIcons: Record<
    string,
    React.ComponentType<{ className?: string }>
  > = {
    facebook: Facebook,
    instagram: Instagram,
    youtube: Youtube,
  };

  return (
    <div className="kalpa-section">
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 md:gap-8">
        {/* Main Info */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="lg:col-span-2 space-y-6"
        >
          <div className="kalpa-card p-6">
            <div className="flex items-center gap-2 mb-4">
              <h2 className="kalpa-heading text-xl">About {vendor.name}</h2>
              {vendor.isVerified && (
                <span className="kalpa-badge-verified  text-orange-600 dark:text-orange-500 bg-orange-50 dark:bg-orange-900">
                  <BadgeCheck className="w-3.5 h-3.5" />
                  Verified
                </span>
              )}
            </div>
            <p className="text-muted-foreground leading-relaxed whitespace-pre-line">
              {vendor.description}
            </p>
          </div>

          {/* Business Info */}
          {vendor.businessInfo && (
            <div className="kalpa-card p-6">
              <h3 className="font-semibold text-foreground mb-4">
                Business Information
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {vendor.businessInfo.address && (
                  <div className="flex items-start gap-3">
                    <div className="p-2 rounded-lg bg-muted">
                      <MapPin className="w-4 h-4 text-muted-foreground" />
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground">Address</p>
                      <p className="font-medium text-foreground">
                        {vendor.businessInfo.address}
                      </p>
                    </div>
                  </div>
                )}
                {vendor.businessInfo.phone && (
                  <div className="flex items-start gap-3">
                    <div className="p-2 rounded-lg bg-muted">
                      <Phone className="w-4 h-4 text-muted-foreground" />
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground">Phone</p>
                      <p className="font-medium text-foreground">
                        {vendor.businessInfo.phone}
                      </p>
                    </div>
                  </div>
                )}
                {vendor.businessInfo.email && (
                  <div className="flex items-start gap-3">
                    <div className="p-2 rounded-lg bg-muted">
                      <Mail className="w-4 h-4 text-muted-foreground" />
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground">Email</p>
                      <p className="font-medium text-foreground">
                        {vendor.businessInfo.email}
                      </p>
                    </div>
                  </div>
                )}
              </div>
            </div>
          )}
        </motion.div>

        {/* Sidebar */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="space-y-6"
        >
          {/* Quick Stats */}
          <div className="kalpa-card p-6">
            <h3 className="font-semibold text-foreground mb-4">
              Store Details
            </h3>
            <div className="space-y-4">
              <div className="flex items-center gap-3">
                <div className="p-2 rounded-lg text-orange-600 dark:text-orange-500 bg-orange-50 dark:bg-orange-900">
                  <Calendar className="w-4 h-4" />
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Member Since</p>
                  <p className="font-medium text-foreground">{formattedDate}</p>
                </div>
              </div>
              <div className="border-t border-border pt-4">
                <div className="grid grid-cols-2 gap-4 text-center">
                  <div>
                    <p className="text-2xl font-bold text-foreground">
                      {vendor.productCount}
                    </p>
                    <p className="text-sm text-muted-foreground">Products</p>
                  </div>
                  <div>
                    <p className="text-2xl font-bold text-foreground">
                      {vendor.followers >= 1000
                        ? `${(vendor.followers / 1000).toFixed(1)}K`
                        : vendor.followers}
                    </p>
                    <p className="text-sm text-muted-foreground">Followers</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Social Links */}
          {vendor.socialLinks && Object.keys(vendor.socialLinks).length > 0 && (
            <div className="kalpa-card p-6">
              <h3 className="font-semibold text-foreground mb-4">Follow Us</h3>
              <div className="flex flex-wrap gap-3">
                {Object.entries(vendor.socialLinks).map(([platform, url]) => {
                  if (!url) return null;
                  const Icon =
                    socialIcons[platform as keyof typeof socialIcons];
                  if (!Icon) return null;

                  return (
                    <Link
                      key={platform}
                      href={url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center justify-center w-10 h-10 rounded-full bg-muted hover:text-white dark:hover:text-orange-500 dark:hover:bg-orange-900 hover:bg-orange-500 transition-colors"
                    >
                      {platform === "tiktok" ? (
                        <svg
                          className="w-5 h-5"
                          viewBox="0 0 24 24"
                          fill="currentColor"
                        >
                          <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64 2.93 2.93 0 0 1 .88.13V9.4a6.84 6.84 0 0 0-1-.05A6.33 6.33 0 0 0 5 20.1a6.34 6.34 0 0 0 10.86-4.43v-7a8.16 8.16 0 0 0 4.77 1.52v-3.4a4.85 4.85 0 0 1-1-.1z" />
                        </svg>
                      ) : (
                        <Icon className="w-5 h-5" />
                      )}
                    </Link>
                  );
                })}
              </div>
            </div>
          )}
        </motion.div>
      </div>
    </div>
  );
};
