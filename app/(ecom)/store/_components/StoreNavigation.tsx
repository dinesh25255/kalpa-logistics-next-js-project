import { motion } from "framer-motion";
import { Home, Grid3X3, Layers, Info, Star, FileText } from "lucide-react";

interface StoreNavigationProps {
  activeTab: string;
  onTabChange: (tab: string) => void;
}

const tabs = [
  { id: "home", label: "Home", icon: Home },
  { id: "products", label: "All Products", icon: Grid3X3 },
  { id: "collections", label: "Collections", icon: Layers },
  { id: "about", label: "About Store", icon: Info },
  { id: "reviews", label: "Reviews", icon: Star },
  { id: "policies", label: "Policies", icon: FileText },
];

export const StoreNavigation = ({
  activeTab,
  onTabChange,
}: StoreNavigationProps) => {
  return (
    <div className="sticky top-28 z-50 bg-background/80 backdrop-blur-sm border-b border-border">
      <div className="kalpa-container">
        <nav className="flex overflow-x-auto scrollbar-hide -mx-4 px-4 md:mx-0 md:px-0">
          <div className="flex gap-1 md:gap-2 py-2">
            {tabs.map((tab) => {
              const Icon = tab.icon;
              const isActive = activeTab === tab.id;

              return (
                <button
                  key={tab.id}
                  onClick={() => onTabChange(tab.id)}
                  className={`relative flex items-center gap-2 px-4 py-2.5 rounded-lg font-medium text-sm whitespace-nowrap transition-all duration-200 ${
                    isActive
                      ? "text-orange-500"
                      : "text-muted-foreground hover:text-foreground hover:bg-muted"
                  }`}
                >
                  <Icon className="w-4 h-4" />
                  {tab.label}
                  {isActive && (
                    <motion.div
                      layoutId="activeTab"
                      className="absolute bottom-0 left-0 right-0 h-0.5 bg-orange-500 rounded-full"
                      transition={{
                        type: "spring",
                        stiffness: 500,
                        damping: 30,
                      }}
                    />
                  )}
                </button>
              );
            })}
          </div>
        </nav>
      </div>
    </div>
  );
};
