
"use client"

import Link from "next/link";
import Image from "next/image";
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
  ShieldCheck,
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
  const [open, setOpen] = useState(false);

  const handleLogout = async () => {
    await auth.signOut();
    router.push("/");
  };

  const filteredItems = navItems.filter(item => 
    profile?.role && item.roles.includes(profile.role)
  );

  const NavContent = () => (
    <div className="flex flex-col h-full bg-primary text-white font-body">
      <div className="p-8 flex items-center gap-4 mb-8">
        <div className="bg-white rounded-2xl p-2 shadow-2xl ring-4 ring-white/10 relative w-12 h-12">
          <Image 
            src="/logo.png" 
            alt="Logo" 
            fill 
            className="object-contain"
          />
        </div>
        <div>
          <h1 className="font-headline font-black text-xl leading-none tracking-tighter uppercase">Unity</h1>
          <p className="text-[10px] text-white/60 tracking-[0.3em] uppercase mt-1 font-black">Youth Group</p>
        </div>
      </div>

      <nav className="flex-1 px-4 space-y-1.5 overflow-y-auto">
        {filteredItems.map((item) => {
          const isActive = pathname === item.href;
          return (
            <Link
              key={item.name}
              href={item.href}
              onClick={() => setOpen(false)}
              className={cn(
                "flex items-center gap-4 px-5 py-3.5 rounded-2xl text-sm font-bold transition-all group border border-transparent",
                isActive 
                  ? "bg-white text-primary shadow-2xl border-white" 
                  : "text-white/80 hover:bg-white/10 hover:text-white"
              )}
            >
              <item.icon className={cn("h-5 w-5 transition-colors", isActive ? "text-primary" : "text-white/60 group-hover:text-white")} />
              <span className="uppercase tracking-widest text-[11px]">{item.name}</span>
            </Link>
          );
        })}
      </nav>

      <div className="p-6 border-t border-white/10 space-y-4">
        {profile && (
          <div className="flex items-center gap-4 px-3 py-3 rounded-2xl bg-white/5 border border-white/10">
            <div className="h-10 w-10 rounded-full bg-white/20 flex items-center justify-center text-xs font-black ring-2 ring-secondary/50 overflow-hidden relative shadow-inner">
              {profile.imageUrl ? (
                <Image src={profile.imageUrl} alt={profile.name} fill className="object-cover" />
              ) : (
                profile.name?.charAt(0) || "U"
              )}
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-black truncate tracking-tight">{profile.name}</p>
              <p className="text-[9px] text-secondary font-black uppercase tracking-widest">{profile.role}</p>
            </div>
          </div>
        )}
        <Button 
          variant="ghost" 
          className="w-full justify-start text-white/80 hover:bg-white/10 hover:text-white gap-4 px-5 py-4 h-auto font-black rounded-2xl transition-all" 
          onClick={handleLogout}
        >
          <LogOut className="h-5 w-5 text-white/60" />
          <span className="uppercase tracking-widest text-[11px]">Logout</span>
        </Button>
      </div>
    </div>
  );

  return (
    <>
      <div className="hidden lg:flex flex-col h-screen w-72 fixed left-0 top-0 z-40 border-r border-white/10 shadow-2xl overflow-hidden">
        <NavContent />
      </div>

      <div className="lg:hidden fixed top-0 left-0 w-full h-20 bg-white border-b z-30 flex items-center px-6 shadow-sm">
        <Sheet open={open} onOpenChange={setOpen}>
          <SheetTrigger asChild>
            <Button variant="ghost" size="icon" className="text-primary hover:bg-primary/5 rounded-xl">
              <Menu className="h-7 w-7" />
            </Button>
          </SheetTrigger>
          <SheetContent side="left" className="p-0 border-none w-80">
            <NavContent />
          </SheetContent>
        </Sheet>
        <div className="ml-4 flex items-center gap-3">
          <div className="relative w-10 h-10">
            <Image src="/logo.png" alt="Logo" fill className="object-contain" />
          </div>
          <span className="font-headline font-black text-xl text-primary tracking-tighter uppercase">Unity Youth</span>
        </div>
      </div>
    </>
  );
}
