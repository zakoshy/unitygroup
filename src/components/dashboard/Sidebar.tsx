
"use client"

import Link from "next/link";
import Image from "next/image";
import { usePathname, useRouter } from "next/navigation";
import { 
  User, 
  FileText, 
  Wallet, 
  Calendar, 
  LogOut, 
  LayoutDashboard,
  ShieldAlert,
  ShieldCheck,
  Menu,
  ChevronLeft,
  ChevronRight,
  UserCircle
} from "lucide-react";
import { cn } from "@/lib/utils";
import { auth } from "@/lib/firebase";
import { useAuth } from "@/context/AuthContext";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTrigger, SheetTitle } from "@/components/ui/sheet";
import { useState, useEffect } from "react";

const navItems = [
  { name: "Dashboard", href: "/dashboard", icon: LayoutDashboard, roles: ['member', 'admin', 'chairperson', 'secretary', 'coordinator', 'treasurer'] },
  { name: "Profile", href: "/dashboard/profile", icon: User, roles: ['member', 'admin', 'chairperson', 'secretary', 'coordinator', 'treasurer'] },
  { name: "Executive Portal", href: "/dashboard/chairperson", icon: ShieldCheck, roles: ['chairperson', 'admin'] },
  { name: "Contributions", href: "/dashboard/contributions", icon: Wallet, roles: ['member', 'admin', 'chairperson', 'secretary', 'coordinator', 'treasurer'] },
  { name: "Minutes", href: "/dashboard/minutes", icon: FileText, roles: ['member', 'admin', 'chairperson', 'secretary', 'coordinator', 'treasurer'] },
  { name: "Events", href: "/dashboard/events", icon: Calendar, roles: ['member', 'admin', 'chairperson', 'secretary', 'coordinator', 'treasurer'] },
  { name: "Admin Panel", href: "/dashboard/admin", icon: ShieldAlert, roles: ['admin'] },
];

export default function DashboardSidebar() {
  const pathname = usePathname();
  const router = useRouter();
  const { profile } = useAuth();
  const [isCollapsed, setIsCollapsed] = useState(false);
  const [isMobileOpen, setIsMobileOpen] = useState(false);

  // Sync state with local storage for persistence
  useEffect(() => {
    const saved = localStorage.getItem("sidebar-collapsed");
    if (saved) setIsCollapsed(saved === "true");
  }, []);

  const toggleSidebar = () => {
    const newState = !isCollapsed;
    setIsCollapsed(newState);
    localStorage.setItem("sidebar-collapsed", String(newState));
    // Dispatch custom event for layout adjustment
    window.dispatchEvent(new CustomEvent('sidebar-toggle', { detail: newState }));
  };

  const handleLogout = async () => {
    await auth.signOut();
    router.push("/");
  };

  const filteredItems = navItems.filter(item => 
    profile?.role && item.roles.includes(profile.role)
  );

  const NavContent = ({ mobile = false }: { mobile?: boolean }) => (
    <div className={cn(
      "flex flex-col h-full bg-primary text-white font-body transition-all duration-300",
      !mobile && isCollapsed ? "w-20" : "w-72"
    )}>
      <div className={cn(
        "p-6 flex items-center mb-8",
        !mobile && isCollapsed ? "justify-center" : "gap-4"
      )}>
        <div className="bg-white rounded-xl p-1.5 shadow-xl ring-2 ring-white/10 relative w-10 h-10 shrink-0">
          <Image 
            src="/logo.png" 
            alt="Logo" 
            fill 
            className="object-contain"
          />
        </div>
        {!mobile && isCollapsed ? null : (
          <div className="animate-in fade-in duration-300">
            <h1 className="font-headline font-black text-lg leading-none tracking-tighter uppercase">Unity</h1>
            <p className="text-[8px] text-white/60 tracking-[0.2em] uppercase mt-1 font-black">Youth Group</p>
          </div>
        )}
      </div>

      <nav className="flex-1 px-3 space-y-1.5 overflow-y-auto">
        {filteredItems.map((item) => {
          const isActive = pathname === item.href;
          return (
            <Link
              key={item.name}
              href={item.href}
              onClick={() => setIsMobileOpen(false)}
              title={isCollapsed ? item.name : ""}
              className={cn(
                "flex items-center gap-4 px-4 py-3 rounded-xl text-sm font-bold transition-all group border border-transparent",
                isActive 
                  ? "bg-white text-primary shadow-lg border-white" 
                  : "text-white/80 hover:bg-white/10 hover:text-white",
                !mobile && isCollapsed && "justify-center px-0"
              )}
            >
              <item.icon className={cn("h-5 w-5 transition-colors shrink-0", isActive ? "text-primary" : "text-white/60 group-hover:text-white")} />
              {!mobile && isCollapsed ? null : <span className="uppercase tracking-widest text-[10px] whitespace-nowrap">{item.name}</span>}
            </Link>
          );
        })}
      </nav>

      <div className="p-4 border-t border-white/10 space-y-4">
        {profile && (
          <div className={cn(
            "flex items-center gap-3 px-2 py-2 rounded-xl bg-white/5 border border-white/10",
            !mobile && isCollapsed && "justify-center"
          )}>
            <div className="h-8 w-8 rounded-full bg-white/20 flex items-center justify-center text-[10px] font-black ring-2 ring-secondary/50 overflow-hidden relative shadow-inner shrink-0">
              {profile.imageUrl ? (
                <Image src={profile.imageUrl} alt={profile.name} fill className="object-cover" />
              ) : (
                profile.name?.charAt(0) || "U"
              )}
            </div>
            {!mobile && isCollapsed ? null : (
              <div className="flex-1 min-w-0 animate-in fade-in">
                <p className="text-xs font-black truncate tracking-tight">{profile.name}</p>
                <p className="text-[8px] text-secondary font-black uppercase tracking-widest">{profile.role}</p>
              </div>
            )}
          </div>
        )}
        
        <Button 
          variant="ghost" 
          className={cn(
            "w-full justify-start text-white/80 hover:bg-white/10 hover:text-white gap-4 px-4 py-3 h-auto font-black rounded-xl transition-all",
            !mobile && isCollapsed && "justify-center px-0"
          )} 
          onClick={handleLogout}
        >
          <LogOut className="h-5 w-5 text-white/60" />
          {!mobile && isCollapsed ? null : <span className="uppercase tracking-widest text-[10px]">Logout</span>}
        </Button>
      </div>

      {/* Toggle Button for Desktop */}
      {!mobile && (
        <button 
          onClick={toggleSidebar}
          className="absolute -right-3 top-20 bg-secondary text-primary p-1 rounded-full shadow-lg border-2 border-white hover:scale-110 transition-transform hidden lg:flex items-center justify-center z-50"
        >
          {isCollapsed ? <ChevronRight className="h-4 w-4" /> : <ChevronLeft className="h-4 w-4" />}
        </button>
      )}
    </div>
  );

  return (
    <>
      <div className={cn(
        "hidden lg:flex flex-col h-screen fixed left-0 top-0 z-40 border-r border-white/10 shadow-2xl transition-all duration-300",
        isCollapsed ? "w-20" : "w-72"
      )}>
        <NavContent />
      </div>

      <div className="lg:hidden fixed top-0 left-0 w-full h-16 bg-white border-b z-30 flex items-center px-4 shadow-sm">
        <Sheet open={isMobileOpen} onOpenChange={setIsMobileOpen}>
          <SheetTrigger asChild>
            <Button variant="ghost" size="icon" className="text-primary hover:bg-primary/5 rounded-lg">
              <Menu className="h-6 w-6" />
            </Button>
          </SheetTrigger>
          <SheetContent side="left" className="p-0 border-none w-72">
            <SheetTitle className="sr-only">Navigation Menu</SheetTitle>
            <NavContent mobile />
          </SheetContent>
        </Sheet>
        <div className="ml-3 flex items-center gap-2">
          <div className="relative w-8 h-8">
            <Image src="/logo.png" alt="Logo" fill className="object-contain" />
          </div>
          <span className="font-headline font-black text-lg text-primary tracking-tighter uppercase">Unity</span>
        </div>
      </div>
    </>
  );
}
