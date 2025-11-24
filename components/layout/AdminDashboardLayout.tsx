import { PropsWithChildren } from "react";
import { SidebarProvider } from "../ui/sidebar";
import { AdminSidebar } from "./admin/AdminSidebar";
import { Header } from "./admin/Header";

const AdminDashboardLayout = ({ children }: PropsWithChildren) => {
  return (
    <SidebarProvider>
      <div className="flex min-h-screen w-full">
        <AdminSidebar />
        <div className="flex-1 flex flex-col">
          <Header />
          <main className="flex-1 p-6 bg-muted/20">{children}</main>
        </div>
      </div>
    </SidebarProvider>
  );
};

export default AdminDashboardLayout;
