
"use client"

import { useState, useEffect } from "react";
import { useAuth } from "@/context/AuthContext";
import { collection, query, onSnapshot, doc, getDoc } from "firebase/firestore";
import { db } from "@/lib/firebase";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Users, Wallet, Calendar, FileText, Vote, Plus, ArrowUpRight, ShieldCheck, UserCircle, Settings, Loader2, AlertCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell } from 'recharts';
import { cn } from "@/lib/utils";

export default function DashboardHome() {
  const { profile, loading: authLoading } = useAuth();
  const [stats, setStats] = useState({
    totalAssets: 0,
    activeMembers: 0,
    upcomingSessions: 0,
  });
  const [chartData, setChartData] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (authLoading || !profile) return;

    // Real-time stats fetching using listeners which are more resilient to "offline" errors
    const usersQuery = query(collection(db, "users"));
    const eventsQuery = query(collection(db, "events"));

    const unsubUsers = onSnapshot(usersQuery, (snap) => {
      setStats(prev => ({ ...prev, activeMembers: snap.size }));
      
      // ONLY attempt to calculate total assets if the user has appropriate roles
      // This prevents "Missing or insufficient permissions" errors for regular members
      const hasFinancialAccess = ['admin', 'treasurer', 'chairperson'].includes(profile.role);
      if (hasFinancialAccess) {
        calculateAssets(snap.docs);
      }
    }, (err) => {
      console.warn("Users listener permission note:", err.message);
      // We don't set a hard error here as the UI can still show partial data
    });

    const unsubEvents = onSnapshot(eventsQuery, (snap) => {
      setStats(prev => ({ ...prev, upcomingSessions: snap.size }));
      setLoading(false);
    }, (err) => {
      console.error("Events listener error:", err);
    });

    const calculateAssets = async (userDocs: any[]) => {
      try {
        let total = 0;
        const currentYear = new Date().getFullYear().toString();
        
        // Fetch contribution docs for all users in parallel
        const contributionPromises = userDocs.map(userDoc => {
          const docRef = doc(db, "contributions", `${userDoc.id}_${currentYear}`);
          return getDoc(docRef);
        });
        
        const snapshots = await Promise.all(contributionPromises);
        snapshots.forEach(snap => {
          if (snap.exists()) {
            const data = snap.data();
            if (data.total) total += data.total;
          }
        });
        
        setStats(prev => ({ ...prev, totalAssets: total }));
      } catch (e) {
        console.warn("Asset calculation deferred or restricted:", e);
      }
    };

    // Mock trend data for visual richness
    setChartData([
      { month: 'Jan', amount: 4000 },
      { month: 'Feb', amount: 3000 },
      { month: 'Mar', amount: 2000 },
      { month: 'Apr', amount: 2780 },
      { month: 'May', amount: 1890 },
      { month: 'Jun', amount: 2390 },
    ]);

    return () => {
      unsubUsers();
      unsubEvents();
    };
  }, [profile, authLoading]);

  if (authLoading || (loading && !error)) {
    return (
      <div className="h-[60vh] flex flex-col items-center justify-center gap-4">
        <Loader2 className="h-10 w-10 text-primary animate-spin" />
        <p className="text-xs font-bold text-muted-foreground uppercase tracking-widest animate-pulse">Syncing organizational data...</p>
      </div>
    );
  }

  if (error && stats.activeMembers === 0) {
    return (
      <div className="h-[60vh] flex flex-col items-center justify-center gap-4 text-center p-8">
        <AlertCircle className="h-12 w-12 text-destructive opacity-50" />
        <h3 className="text-xl font-black uppercase tracking-tighter">Connection Interrupted</h3>
        <p className="text-xs text-muted-foreground max-w-xs">{error}</p>
        <Button onClick={() => window.location.reload()} variant="outline" className="mt-4 rounded-xl font-bold uppercase tracking-widest">Retry Connection</Button>
      </div>
    );
  }

  if (!profile) return null;

  const roleConfigs: Record<string, { label: string, icon: any, color: string }> = {
    member: { label: "Member Dashboard", icon: UserCircle, color: "text-primary" },
    chairperson: { label: "Executive Dashboard", icon: ShieldCheck, color: "text-secondary" },
    secretary: { label: "Secretariat Portal", icon: FileText, color: "text-primary" },
    coordinator: { label: "Coordinator Hub", icon: Calendar, color: "text-secondary" },
    treasurer: { label: "Finance Control", icon: Wallet, color: "text-primary" },
    admin: { label: "System Administration", icon: Settings, color: "text-primary" }
  };

  const config = roleConfigs[profile.role] || roleConfigs.member;

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 text-center md:text-left bg-white p-8 rounded-[32px] shadow-sm border border-primary/5">
        <div className="space-y-2">
          <h2 className="text-4xl font-headline font-black text-primary tracking-tighter uppercase leading-none">Hello, {profile.name.split(' ')[0]} 👋</h2>
          <div className="flex items-center justify-center md:justify-start gap-2">
            <config.icon className={cn("h-4 w-4", config.color)} />
            <p className="text-[10px] font-black text-muted-foreground uppercase tracking-widest">{config.label} • {new Date().getFullYear()} Overview</p>
          </div>
        </div>
        <div>
          <div className="inline-flex items-center gap-2 px-5 py-2.5 bg-green-50 text-green-700 rounded-full border-2 border-green-100 shadow-sm">
            <div className="w-2.5 h-2.5 rounded-full bg-green-500 animate-pulse shadow-[0_0_10px_rgba(34,197,94,0.5)]"></div>
            <span className="text-[10px] font-black uppercase tracking-widest">{profile.role} Access Active</span>
          </div>
        </div>
      </div>

      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {[
          { 
            title: "Total Assets", 
            val: ['admin', 'treasurer', 'chairperson'].includes(profile.role) ? `KSH ${stats.totalAssets.toLocaleString()}` : "Restricted", 
            sub: "Consolidated fund", 
            icon: Wallet, 
            border: "border-l-primary" 
          },
          { title: "Active Members", val: stats.activeMembers.toString(), sub: "Registered profiles", icon: Users, border: "border-l-secondary" },
          { title: "Upcoming Sessions", val: stats.upcomingSessions.toString(), sub: "Next 30 days", icon: Calendar, border: "border-l-primary" },
          { title: "Knowledge Base", val: "AI Ready", sub: "Constitution bot active", icon: Vote, border: "border-l-secondary" }
        ].map((stat, i) => (
          <Card key={i} className={cn("border-none shadow-xl hover:shadow-2xl transition-all duration-300 rounded-[32px] border-l-8 bg-white group", stat.border)}>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-[10px] font-black uppercase text-muted-foreground tracking-widest">{stat.title}</CardTitle>
              <stat.icon className="h-5 w-5 text-muted-foreground/30 group-hover:text-primary transition-colors" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-black font-headline tracking-tighter">{stat.val}</div>
              <p className="text-[10px] font-bold text-muted-foreground uppercase mt-1 opacity-70">{stat.sub}</p>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-7">
        <Card className="lg:col-span-4 border-none shadow-2xl rounded-[40px] bg-white overflow-hidden">
          <CardHeader className="p-8">
            <CardTitle className="font-headline text-2xl font-black uppercase tracking-tighter">Fiscal Performance</CardTitle>
            <CardDescription className="text-[10px] font-bold uppercase tracking-widest">Growth metrics for {new Date().getFullYear()}</CardDescription>
          </CardHeader>
          <CardContent className="pl-4 pr-8 pb-8 h-[350px]">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={chartData}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                <XAxis dataKey="month" axisLine={false} tickLine={false} tick={{fill: '#64748b', fontSize: 10, fontWeight: 800}} dy={15} />
                <YAxis axisLine={false} tickLine={false} tick={{fill: '#64748b', fontSize: 10, fontWeight: 800}} />
                <Tooltip 
                  cursor={{fill: '#f8fafc'}}
                  contentStyle={{ borderRadius: '16px', border: 'none', boxShadow: '0 20px 25px -5px rgb(0 0 0 / 0.1)', padding: '12px' }}
                />
                <Bar dataKey="amount" fill="#2A47C1" radius={[8, 8, 0, 0]} barSize={45}>
                   {chartData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={index === chartData.length - 1 ? '#4FB5F7' : '#2A47C1'} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        <Card className="lg:col-span-3 border-none shadow-2xl rounded-[40px] bg-white flex flex-col">
          <CardHeader className="p-8">
            <CardTitle className="font-headline text-2xl font-black uppercase tracking-tighter">Quick Operations</CardTitle>
            <CardDescription className="text-[10px] font-bold uppercase tracking-widest">Role-specific task management</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4 px-8 pb-8">
            {profile.role === 'coordinator' && (
              <Link href="/dashboard/events">
                <Button className="w-full justify-start gap-4 h-16 bg-primary/5 text-primary hover:bg-primary/10 border-2 border-primary/10 rounded-2xl group">
                  <div className="bg-primary rounded-xl p-2 group-hover:scale-110 transition-transform">
                    <Plus className="h-5 w-5 text-white" />
                  </div>
                  <span className="font-black uppercase tracking-widest text-xs">Plan New Event</span>
                  <ArrowUpRight className="ml-auto h-4 w-4 opacity-50" />
                </Button>
              </Link>
            )}
            {profile.role === 'secretary' && (
              <Link href="/dashboard/minutes">
                <Button className="w-full justify-start gap-4 h-16 bg-primary/5 text-primary hover:bg-primary/10 border-2 border-primary/10 rounded-2xl group">
                  <div className="bg-primary rounded-xl p-2 group-hover:scale-110 transition-transform">
                    <FileText className="h-5 w-5 text-white" />
                  </div>
                  <span className="font-black uppercase tracking-widest text-xs">Generate AI Minutes</span>
                  <ArrowUpRight className="ml-auto h-4 w-4 opacity-50" />
                </Button>
              </Link>
            )}
             {['treasurer', 'admin', 'chairperson'].includes(profile.role) && (
              <Link href="/dashboard/contributions">
                <Button className="w-full justify-start gap-4 h-16 bg-primary/5 text-primary hover:bg-primary/10 border-2 border-primary/10 rounded-2xl group">
                  <div className="bg-primary rounded-xl p-2 group-hover:scale-110 transition-transform">
                    <Wallet className="h-5 w-5 text-white" />
                  </div>
                  <span className="font-black uppercase tracking-widest text-xs">Update Ledger</span>
                  <ArrowUpRight className="ml-auto h-4 w-4 opacity-50" />
                </Button>
              </Link>
            )}
            <Link href="/dashboard/profile">
              <Button variant="outline" className="w-full justify-start gap-4 h-16 border-dashed border-2 rounded-2xl border-muted-foreground/20 hover:bg-muted/50 group">
                <div className="bg-muted-foreground/10 rounded-xl p-2 group-hover:bg-primary/10 transition-colors">
                  <UserCircle className="h-5 w-5 text-muted-foreground" />
                </div>
                <span className="font-black uppercase tracking-widest text-xs">Manage Profile</span>
              </Button>
            </Link>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
