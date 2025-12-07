import { motion } from "framer-motion";
import { Truck, RotateCcw, Shield, Clock } from "lucide-react";
import { Vendor } from "../../types/";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

interface PoliciesSectionProps {
  vendor: Vendor;
}

export const PoliciesSection = ({ vendor }: PoliciesSectionProps) => {
  const policies = [
    {
      id: "shipping",
      title: "Shipping Policy",
      icon: Truck,
      content:
        vendor.policies?.shipping ||
        "Contact the seller for shipping information.",
      color: "text-cyan-600 dark:text-cyan-500",
      bgColor: "bg-cyan-50 dark:bg-cyan-500/10",
    },
    {
      id: "returns",
      title: "Returns & Refunds",
      icon: RotateCcw,
      content:
        vendor.policies?.returns ||
        "Contact the seller for return policy information.",
      color: "text-orange-600 dark:text-orange-500",
      bgColor: "bg-orange-50 dark:bg-orange-500/10",
    },
    {
      id: "warranty",
      title: "Warranty",
      icon: Shield,
      content:
        vendor.policies?.warranty ||
        "Contact the seller for warranty information.",
      color: "text-green-600 dark:text-green-500",
      bgColor: "bg-green-50 dark:bg-green-500/10",
    },
    {
      id: "hours",
      title: "Operating Hours",
      icon: Clock,
      content:
        vendor.policies?.operatingHours ||
        "Contact the seller for operating hours.",
      color: "text-orange-600 dark:text-orange-500",
      bgColor: "bg-orange-50 dark:bg-orange-500/10",
    },
  ];

  return (
    <div className="kalpa-section">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="max-w-3xl mx-auto"
      >
        <div className="text-center mb-8">
          <h2 className="text-2xl md:text-3xl font-bold text-gray-900 dark:text-foreground">
            Store Policies
          </h2>
          <p className="text-sm md:text-base text-muted-foreground mt-2">
            Important information about shipping, returns, and more
          </p>
        </div>

        <Accordion type="single" collapsible className="space-y-4">
          {policies.map((policy, index) => {
            const Icon = policy.icon;
            return (
              <motion.div
                key={policy.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: index * 0.1 }}
              >
                <AccordionItem
                  value={policy.id}
                  className="bg-white dark:bg-card rounded-xl border border-gray-100 dark:border-border overflow-hidden shadow-sm"
                >
                  <AccordionTrigger className="px-6 py-4 hover:no-underline hover:bg-gray-50 dark:hover:bg-muted/50 transition-colors">
                    <div className="flex items-center gap-4">
                      <div className={`p-2.5 rounded-lg ${policy.bgColor}`}>
                        <Icon className={`w-5 h-5 ${policy.color}`} />
                      </div>
                      <span className="font-semibold text-gray-900 dark:text-foreground text-left">
                        {policy.title}
                      </span>
                    </div>
                  </AccordionTrigger>
                  <AccordionContent className="px-6 pb-6">
                    <div className="pl-14">
                      <p className="text-muted-foreground leading-relaxed whitespace-pre-line">
                        {policy.content}
                      </p>
                    </div>
                  </AccordionContent>
                </AccordionItem>
              </motion.div>
            );
          })}
        </Accordion>

        {/* Contact CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.5 }}
          className="mt-8 text-center p-6 bg-white dark:bg-card rounded-xl border border-gray-100 dark:border-border shadow-sm"
        >
          <h3 className="font-semibold text-gray-900 dark:text-foreground mb-2">
            Have questions about our policies?
          </h3>
          <p className="text-muted-foreground mb-4">
            Feel free to reach out to us anytime. We're here to help!
          </p>
          <button className="px-6 py-2.5 bg-orange-500 text-white rounded-lg font-medium hover:bg-orange-600 transition-colors shadow-sm">
            Contact Seller
          </button>
        </motion.div>
      </motion.div>
    </div>
  );
};
