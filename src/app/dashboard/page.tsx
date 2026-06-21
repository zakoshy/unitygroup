
"use client"

import { useState, useEffect } from "react";
import { useAuth } from "@/context/AuthContext";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Users, Wallet, Calendar, FileText, Vote, Plus, ArrowUpRight, ShieldCheck, UserCircle, Settings } from "lucide-react";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell } from 'recharts';

const dummyData = [
  { month: 'Jan', amount: 4000 },
  { month: 'Feb', amount: 3000 },
  { month: 'Mar', amount: 2000 },
  { month: 'Apr', amount: 2780 },
  { month: 'May', amount: 1890 },
  { month: 'Jun', amount: 2390 },
];

export default function DashboardHome() {
  const { profile } = useAuth();
  const [currentYear, setCurrentYear] = useState<number | null>(null);

  useEffect(() => {
    setCurrentYear(new Date().getFullYear());
  }, []);

  if (!profile) return null;

  const displayYear = currentYear || 2025;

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
    <div className="space-y-8">
      <div className="flex items-end justify-between">
        <div className="space-y-1">
          <h2 className="text-3xl font-headline font-bold text-primary">Hello, {profile.name.split(' ')[0]} 👋</h2>
          <div className="flex items-center gap-2">
            <config.icon className={`h-4 w-4 ${config.color}`} />
            <p className="text-muted-foreground font-semibold">{config.label} • {displayYear} Overview</p>
          </div>
        </div>
        <div className="hidden md:block">
          <div className="flex items-center gap-2 px-3 py-1.5 bg-green-50 text-green-700 rounded-full border border-green-100">
            <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></div>
            <span className="text-sm font-semibold capitalize">{profile.role} Access Active</span>
          </div>
        </div>
      </div>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
        <Card className="border-none shadow-md hover:shadow-lg transition-all border-l-4 border-l-primary">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-bold uppercase text-muted-foreground tracking-tight">Total Assets</CardTitle>
            <Wallet className="h-4 w-4 text-primary" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold font-headline">$45,231.89</div>
            <p className="text-xs text-muted-foreground">+20.1% from last month</p>
          </CardContent>
        </Card>
        <Card className="border-none shadow-md hover:shadow-lg transition-all border-l-4 border-l-secondary">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-bold uppercase text-muted-foreground tracking-tight">Active Members</CardTitle>
            <Users className="h-4 w-4 text-secondary" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold font-headline">128</div>
            <p className="text-xs text-muted-foreground">+4 new this week</p>
          </CardContent>
        </Card>
        <Card className="border-none shadow-md hover:shadow-lg transition-all border-l-4 border-l-primary">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-bold uppercase text-muted-foreground tracking-tight">Upcoming Events</CardTitle>
            <Calendar className="h-4 w-4 text-primary" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold font-headline">3</div>
            <p className="text-xs text-muted-foreground">Next: Nov 17th</p>
          </CardContent>
        </Card>
        <Card className="border-none shadow-md hover:shadow-lg transition-all border-l-4 border-l-secondary">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-bold uppercase text-muted-foreground tracking-tight">Open Polls</CardTitle>
            <Vote className="h-4 w-4 text-secondary" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold font-headline">2</div>
            <p className="text-xs text-muted-foreground">Votes pending</p>
          </CardContent>
        </Card>
      </div>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-7">
        <Card className="lg:col-span-4 border-none shadow-md">
          <CardHeader>
            <CardTitle className="font-headline">Fiscal Performance</CardTitle>
            <CardDescription>Monthly group contributions for {displayYear}</CardDescription>
          </CardHeader>
          <CardContent className="pl-2 h-[300px]">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={dummyData}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                <XAxis dataKey="month" axisLine={false} tickLine={false} tick={{fill: '#64748b', fontSize: 12}} dy={10} />
                <YAxis axisLine={false} tickLine={false} tick={{fill: '#64748b', fontSize: 12}} />
                <Tooltip 
                  cursor={{fill: '#f8fafc'}}
                  contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
                />
                <Bar dataKey="amount" fill="#2A47C1" radius={[4, 4, 0, 0]} barSize={40}>
                   {dummyData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={index === dummyData.length - 1 ? '#4FB5F7' : '#2A47C1'} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        <Card className="lg:col-span-3 border-none shadow-md">
          <CardHeader>
            <CardTitle className="font-headline">Quick Actions</CardTitle>
            <CardDescription>Common tasks for your {profile.role} account</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            {profile.role === 'coordinator' && (
              <Link href="/dashboard/events">
                <Button className="w-full justify-start gap-3 h-12 bg-primary/5 text-primary hover:bg-primary/10 border border-primary/10 shadow-none">
                  <div className="bg-primary rounded-lg p-1.5">
                    <Plus className="h-4 w-4 text-white" />
                  </div>
                  <span className="font-bold">Plan New Event</span>
                  <ArrowUpRight className="ml-auto h-4 w-4 opacity-50" />
                </Button>
              </Link>
            )}
            {profile.role === 'secretary' && (
              <Link href="/dashboard/minutes">
                <Button className="w-full justify-start gap-3 h-12 bg-primary/5 text-primary hover:bg-primary/10 border border-primary/10 shadow-none">
                  <div className="bg-primary rounded-lg p-1.5">
                    <FileText className="h-4 w-4 text-white" />
                  </div>
                  <span className="font-bold">Generate AI Minutes</span>
                  <ArrowUpRight className="ml-auto h-4 w-4 opacity-50" />
                </Button>
              </Link>
            )}
             {profile.role === 'treasurer' && (
              <Link href="/dashboard/contributions">
                <Button className="w-full justify-start gap-3 h-12 bg-primary/5 text-primary hover:bg-primary/10 border border-primary/10 shadow-none">
                  <div className="bg-primary rounded-lg p-1.5">
                    <Wallet className="h-4 w-4 text-white" />
                  </div>
                  <span className="font-bold">Update Ledger</span>
                  <ArrowUpRight className="ml-auto h-4 w-4 opacity-50" />
                </Button>
              </Link>
            )}
            <Link href="/dashboard/profile">
              <Button variant="outline" className="w-full justify-start gap-3 h-12 border-dashed">
                <UserCircle className="h-4 w-4 text-muted-foreground" />
                Manage Profile
              </Button>
            </Link>
          </CardContent>
        </Card>
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        <Card className="border-none shadow-md">
          <CardHeader>
            <CardTitle className="font-headline">Recent Minutes</CardTitle>
            <CardDescription>Stay updated with group discussions</CardDescription>
          </CardHeader>
          <CardContent>
             <div className="space-y-4">
               {[1, 2].map(i => (
                 <Link key={i} href="/dashboard/minutes" className="flex items-center gap-4 p-4 rounded-xl bg-muted/30 hover:bg-muted/50 transition-colors group">
                   <div className="bg-white rounded-lg p-2 shadow-sm">
                     <FileText className="h-6 w-6 text-primary" />
                   </div>
                   <div className="flex-1">
                     <h4 className="font-bold text-sm">Session Review Nov {i}</h4>
                     <p className="text-xs text-muted-foreground">Digital Archive • Verified</p>
                   </div>
                   <ArrowUpRight className="h-4 w-4 text-muted-foreground opacity-0 group-hover:opacity-100 transition-opacity" />
                 </Link>
               ))}
             </div>
          </CardContent>
        </Card>

        <Card className="border-none shadow-md">
          <CardHeader>
            <CardTitle className="font-headline">System News</CardTitle>
            <CardDescription>Announcements and updates</CardDescription>
          </CardHeader>
          <CardContent>
             <div className="space-y-4">
               <div className="p-4 rounded-xl border border-secondary/20 bg-secondary/5">
                 <h4 className="font-bold text-sm text-secondary-foreground">Role-Based Dashboard Released</h4>
                 <p className="text-xs text-muted-foreground mt-1">Your dashboard now dynamically adapts to your organizational role.</p>
               </div>
                <div className="p-4 rounded-xl border border-primary/20 bg-primary/5">
                 <h4 className="font-bold text-sm text-primary">New Security Protocols</h4>
                 <p className="text-xs text-muted-foreground mt-1">First signup is automatically assigned as Admin for secure bootstrapping.</p>
               </div>
             </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
