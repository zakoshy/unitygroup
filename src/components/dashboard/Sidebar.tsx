"use client"

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { 
  User, 
  FileText, 
  Wallet, 
  Users, 
  Calendar, 
  Settings, 
  LogOut, 
  Vote,
  LayoutDashboard,
  Rocket,
  ShieldAlert,
  Menu,
  X
} from "lucide-react";
import { cn } from "@/lib/utils";
import { auth } from "@/lib/firebase";
import { useAuth } from "@/context/AuthContext";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { useState } from "react";

const navItems = [
  { name: "Dashboard", href: "/dashboard", icon: LayoutDashboard, roles: ['member', 'admin', 'chairperson', 'secretary', 'coordinator', 'treasurer'] },
  { name: "Profile", href: "/dashboard/profile", icon: User, roles: ['member', 'admin', 'chairperson', 'secretary', 'coordinator', 'treasurer'] },
  { name: "Constitution", href: "/dashboard/constitution", icon: FileText, roles: ['member', 'admin', 'chairperson', 'secretary', 'coordinator', 'treasurer'] },
  { name: "Contributions", href: "/dashboard/contributions", icon: Wallet, roles: ['member', 'admin', 'chairperson', 'secretary', 'coordinator', 'treasurer'] },
  { name: "Minutes", href: "/dashboard/minutes", icon: FileText, roles: ['member', 'admin', 'chairperson', 'secretary', 'coordinator', 'treasurer'] },
  { name: "Polls", href: "/dashboard/polls", icon: Vote, roles: ['member', 'admin', 'chairperson', 'secretary', 'coordinator', 'treasurer'] },
  { name: "Events", href: "/dashboard/events", icon: Calendar, roles: ['member', 'admin', 'chairperson', 'secretary', 'coordinator', 'treasurer'] },
  { name: "Admin Panel", href: "/dashboard/admin", icon: ShieldAlert, roles: ['admin'] },
];

export default function DashboardSidebar() {
  const pathname = usePathname();
  const router = useRouter();
  const { profile } = useAuth();
  const [open, setOpen] = useState(false);

  const handleLogout = async () => {
    await auth.signOut();
    router.push("/");
  };

  const filteredItems = navItems.filter(item => 
    profile?.role && item.roles.includes(profile.role)
  );

  const NavContent = () => (
    <div className="flex flex-col h-full bg-primary text-white">
      <div className="p-6 flex items-center gap-3 mb-6">
        <div className="bg-white rounded-lg p-1.5 shadow-lg">
          <Rocket className="h-6 w-6 text-primary" />
        </div>
        <div>
          <h1 className="font-headline font-bold text-lg leading-none">Unity</h1>
          <p className="text-[10px] text-white/60 tracking-widest uppercase mt-1">Youth Group</p>
        </div>
      </div>

      <nav className="flex-1 px-4 space-y-1 overflow-y-auto">
        {filteredItems.map((item) => {
          const isActive = pathname === item.href;
          return (
            <Link
              key={item.name}
              href={item.href}
              onClick={() => setOpen(false)}
              className={cn(
                "flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-semibold transition-all group",
                isActive 
                  ? "bg-secondary text-primary shadow-md" 
                  : "text-white/80 hover:bg-white/10 hover:text-white"
              )}
            >
              <item.icon className={cn("h-5 w-5", isActive ? "text-primary" : "text-white/60 group-hover:text-white")} />
              {item.name}
            </Link>
          );
        })}
      </nav>

      <div className="p-4 border-t border-white/10 space-y-3">
        {profile && (
          <div className="flex items-center gap-3 px-2 py-2 mb-2">
            <div className="h-10 w-10 rounded-full bg-white/20 flex items-center justify-center text-xs font-bold ring-2 ring-secondary overflow-hidden">
              {profile.imageUrl ? (
                <img src={profile.imageUrl} alt={profile.name} className="w-full h-full object-cover" />
              ) : (
                profile.name?.charAt(0) || "U"
              )}
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-bold truncate">{profile.name}</p>
              <p className="text-[10px] text-white/60 uppercase font-bold tracking-tight">{profile.role}</p>
            </div>
          </div>
        )}
        <Button 
          variant="ghost" 
          className="w-full justify-start text-white/80 hover:bg-white/10 hover:text-white gap-3 px-4 py-3 h-auto font-bold" 
          onClick={handleLogout}
        >
          <LogOut className="h-5 w-5 text-white/60" />
          Logout
        </Button>
      </div>
    </div>
  );

  return (
    <>
      {/* Desktop Sidebar */}
      <div className="hidden lg:flex flex-col h-screen w-64 fixed left-0 top-0 z-40 border-r border-white/10 shadow-xl overflow-hidden">
        <NavContent />
      </div>

      {/* Mobile Sidebar Trigger */}
      <div className="lg:hidden fixed top-0 left-0 w-full h-16 bg-white border-b z-30 flex items-center px-4">
        <Sheet open={open} onOpenChange={setOpen}>
          <SheetTrigger asChild>
            <Button variant="ghost" size="icon" className="text-primary">
              <Menu className="h-6 w-6" />
            </Button>
          </SheetTrigger>
          <SheetContent side="left" className="p-0 border-none w-72">
            <NavContent />
          </SheetContent>
        </Sheet>
        <div className="ml-3 flex items-center gap-2">
          <Rocket className="h-5 w-5 text-primary" />
          <span className="font-headline font-bold text-lg text-primary">Unity Youth</span>
        </div>
      </div>
    </>
  );
}
