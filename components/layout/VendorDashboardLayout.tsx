import { PropsWithChildren } from "react";
import { SidebarProvider } from "../ui/sidebar";
import { AppSidebar } from "./vendor/AppSidebar";
import { DashboardHeader } from "./vendor/DashboardHeader";

const VendorDashboardLayout = ({ children }: PropsWithChildren) => {
  return (
    <SidebarProvider>
      <div className="flex min-h-screen w-full">
        <AppSidebar />
        <div className="flex-1 flex flex-col">
          <DashboardHeader />
          <main className="flex-1 p-6 bg-muted/20">{children}</main>
        </div>
      </div>
    </SidebarProvider>
  );
};

export default VendorDashboardLayout;
