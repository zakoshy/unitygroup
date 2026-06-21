
"use client"

import { AuthProvider, useAuth } from "@/context/AuthContext";
import DashboardSidebar from "@/components/dashboard/Sidebar";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { Loader2, AlertCircle } from "lucide-react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";

function DashboardContent({ children }: { children: React.ReactNode }) {
  const { user, profile, loading } = useAuth();
  const router = useRouter();
  const [isCollapsed, setIsCollapsed] = useState(false);

  useEffect(() => {
    if (!loading && !user) {
      router.push("/auth/login");
    }
  }, [user, loading, router]);

  useEffect(() => {
    // Listen for sidebar toggle events
    const handleToggle = (e: any) => setIsCollapsed(e.detail);
    window.addEventListener('sidebar-toggle', handleToggle);
    
    // Initial state check
    const saved = localStorage.getItem("sidebar-collapsed");
    if (saved) setIsCollapsed(saved === "true");

    return () => window.removeEventListener('sidebar-toggle', handleToggle);
  }, []);

  if (loading) {
    return (
      <div className="h-screen flex items-center justify-center bg-background">
        <div className="flex flex-col items-center gap-4">
          <div className="relative w-16 h-16 animate-pulse">
            <DashboardLogo />
          </div>
          <Loader2 className="h-8 w-8 text-primary animate-spin" />
          <p className="text-xs font-bold text-muted-foreground uppercase tracking-widest animate-pulse">Verifying Session...</p>
        </div>
      </div>
    );
  }

  if (!user) return null;

  // Handle case where user is logged in but profile hasn't synced or doesn't exist yet
  if (!profile) {
    return (
      <div className="h-screen flex items-center justify-center bg-background p-4">
        <div className="max-w-md w-full text-center space-y-6">
          <div className="mx-auto w-16 h-16 bg-amber-50 rounded-2xl flex items-center justify-center text-amber-500">
            <AlertCircle className="h-10 w-10" />
          </div>
          <div className="space-y-2">
            <h2 className="text-2xl font-black uppercase tracking-tight">Syncing Profile...</h2>
            <p className="text-sm text-muted-foreground">We're retrieving your membership data. This usually takes a moment.</p>
          </div>
          <Button variant="outline" onClick={() => window.location.reload()} className="w-full">
            Refresh Dashboard
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="flex min-h-screen bg-background font-body">
      <DashboardSidebar />
      <main className={cn(
        "flex-1 transition-all duration-300 p-4 md:p-8 mt-16 lg:mt-0 flex justify-center overflow-x-hidden",
        isCollapsed ? "lg:ml-20" : "lg:ml-72"
      )}>
        <div className="w-full max-w-6xl mx-auto">
          {children}
        </div>
      </main>
    </div>
  );
}

function DashboardLogo() {
  return (
    <div className="p-2 bg-white rounded-2xl shadow-xl ring-4 ring-primary/5">
       <img src="/logo.png" alt="Unity Logo" className="w-full h-full object-contain" />
    </div>
  );
}

export default function RootDashboardLayout({ children }: { children: React.ReactNode }) {
  return (
    <AuthProvider>
      <DashboardContent>{children}</DashboardContent>
    </AuthProvider>
  );
}
