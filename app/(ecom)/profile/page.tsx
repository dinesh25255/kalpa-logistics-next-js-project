"use client";
import { useState } from "react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { User, Package, Heart, LogOut, Loader2 } from "lucide-react";
import { useRouter } from "next/navigation";
import { useLogoutMutation } from "@/store/api/authApi";
import { toast } from "sonner";
import ProtectedRoute from "@/components/shared/ProtectedRoute";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";

const Profile = () => {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [showLogoutDialog, setShowLogoutDialog] = useState(false);
  const [profile, setProfile] = useState({
    full_name: "Animesh Dahal",
    phone: "9865410868",
    email: "animesh@gmail.com",
  });

  // RTK Query logout mutation
  const [logout, { isLoading: isLoggingOut }] = useLogoutMutation();

  const handleUpdateProfile = async (e: React.FormEvent) => {};

  const handleSignOut = async () => {
    try {
      // Call logout API
      await logout().unwrap();

      // Show success message
      toast.success("Logged out successfully!");

      // Redirect to home page
      router.push("/");
    } catch (error: any) {
      // Even if API fails, we still logout locally (state is cleared in authApi)
      console.error("Logout error:", error);

      // Show error but still redirect
      toast.error("Logged out locally");
      router.push("/");
    }
  };

  return (
    <ProtectedRoute allowedRoles={["customer"]}>
      <div className="container mx-auto px-4 py-8">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-3xl font-bold mb-8">My Account</h1>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {/* Sidebar */}
            <div className="space-y-2">
              <button className="w-full flex items-center gap-3 px-4 py-3 rounded-lg bg-primary/10 text-primary font-semibold">
                <User size={20} />
                Profile
              </button>
              <button
                onClick={() => router.push("/orders")}
                className="w-full flex items-center gap-3 px-4 py-3 rounded-lg hover:bg-muted"
              >
                <Package size={20} />
                Orders
              </button>
              <button
                onClick={() => router.push("/wishlist")}
                className="w-full flex items-center gap-3 px-4 py-3 rounded-lg hover:bg-muted"
              >
                <Heart size={20} />
                Wishlist
              </button>
              <button
                onClick={() => setShowLogoutDialog(true)}
                disabled={isLoggingOut}
                className="w-full flex items-center gap-3 px-4 py-3 rounded-lg hover:bg-destructive/10 text-destructive disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {isLoggingOut ? (
                  <Loader2 size={20} className="animate-spin" />
                ) : (
                  <LogOut size={20} />
                )}
                {isLoggingOut ? "Signing Out..." : "Sign Out"}
              </button>
            </div>

            {/* Profile Form */}
            <div className="md:col-span-2">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="bg-card border border-border rounded-xl p-6"
              >
                <h2 className="text-xl font-bold mb-6">Profile Information</h2>
                <form onSubmit={handleUpdateProfile} className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="full_name">Full Name</Label>
                    <Input
                      id="full_name"
                      value={profile.full_name}
                      onChange={(e) =>
                        setProfile({ ...profile, full_name: e.target.value })
                      }
                      required
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="email">Email</Label>
                    <Input
                      id="email"
                      type="email"
                      value={profile.email}
                      disabled
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="phone">Phone</Label>
                    <Input
                      id="phone"
                      value={profile.phone}
                      onChange={(e) =>
                        setProfile({ ...profile, phone: e.target.value })
                      }
                    />
                  </div>
                  <Button type="submit" disabled={loading}>
                    {loading ? "Saving..." : "Save Changes"}
                  </Button>
                </form>
              </motion.div>
            </div>
          </div>
        </div>
      </div>

      <AlertDialog open={showLogoutDialog} onOpenChange={setShowLogoutDialog}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>
              Are you sure you want to logout?
            </AlertDialogTitle>
            <AlertDialogDescription>
              You will be redirected to the home page.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancel</AlertDialogCancel>
            <AlertDialogAction
              onClick={handleSignOut}
              className="bg-destructive hover:bg-destructive/90"
            >
              {isLoggingOut ? "Logging out..." : "Logout"}
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </ProtectedRoute>
  );
};

export default Profile;
