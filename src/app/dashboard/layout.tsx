
"use client"

import { AuthProvider, useAuth } from "@/context/AuthContext";
import DashboardSidebar from "@/components/dashboard/Sidebar";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { Loader2, AlertCircle, RefreshCw } from "lucide-react";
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
    const handleToggle = (e: any) => setIsCollapsed(e.detail);
    window.addEventListener('sidebar-toggle', handleToggle);
    
    const saved = localStorage.getItem("sidebar-collapsed");
    if (saved) setIsCollapsed(saved === "true");

    return () => window.removeEventListener('sidebar-toggle', handleToggle);
  }, []);

  if (loading) {
    return (
      <div className="h-screen flex items-center justify-center bg-background">
        <div className="flex flex-col items-center gap-4">
          <div className="relative w-16 h-16">
            <DashboardLogo />
          </div>
          <Loader2 className="h-8 w-8 text-primary animate-spin" />
          <p className="text-[10px] font-black text-muted-foreground uppercase tracking-widest animate-pulse">Establishing Secure Session...</p>
        </div>
      </div>
    );
  }

  if (!user) return null;

  // Handle case where profile is not found in Firestore
  if (!profile && !loading) {
    return (
      <div className="h-screen flex items-center justify-center bg-background p-4">
        <div className="max-w-md w-full text-center space-y-6 bg-white p-10 rounded-[40px] shadow-2xl">
          <div className="mx-auto w-20 h-20 bg-amber-50 rounded-3xl flex items-center justify-center text-amber-500 ring-8 ring-amber-500/5">
            <AlertCircle className="h-10 w-10" />
          </div>
          <div className="space-y-2">
            <h2 className="text-2xl font-black uppercase tracking-tighter text-primary">Identity Not Found</h2>
            <p className="text-xs text-muted-foreground font-medium leading-relaxed">
              We recognized your account, but your membership profile hasn't synchronized yet. 
              Please try refreshing or contact the administrator if this persists.
            </p>
          </div>
          <Button onClick={() => window.location.reload()} className="w-full h-12 rounded-xl font-bold uppercase tracking-widest">
            <RefreshCw className="mr-2 h-4 w-4" /> Retry Sync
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
