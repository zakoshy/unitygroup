"use client"

import { useState, useEffect } from "react";
import { collection, query, onSnapshot, doc, getDoc } from "firebase/firestore";
import { db } from "@/lib/firebase";
import { useAuth } from "@/context/AuthContext";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Loader2, PieChart, TrendingUp, Users, ArrowUpRight } from "lucide-react";
import { UserProfile } from "@/types/user";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell } from 'recharts';
import { cn } from "@/lib/utils";

export default function SharesPage() {
  const { profile } = useAuth();
  const [loading, setLoading] = useState(true);
  const [groupTotal, setGroupTotal] = useState(0);
  const [memberPerformance, setMemberPerformance] = useState<any[]>([]);

  useEffect(() => {
    if (profile?.role !== 'admin') return;

    const currentYear = new Date().getFullYear();
    const usersQuery = query(collection(db, "users"));

    const unsubscribe = onSnapshot(usersQuery, async (snapshot) => {
      const userList = snapshot.docs
        .map(doc => ({ id: doc.id, ...doc.data() } as UserProfile))
        .filter(u => u.role !== 'admin');

      let totalFund = 0;
      const performanceData: any[] = [];

      // Fetch contribution docs for all members
      const contributionPromises = userList.map(async (user) => {
        const docRef = doc(db, "contributions", `${user.uid}_${currentYear}`);
        const snap = await getDoc(docRef);
        const amount = snap.exists() ? snap.data().total || 0 : 0;
        totalFund += amount;
        return {
          name: user.name,
          amount: amount,
          imageUrl: user.imageUrl,
          role: user.role
        };
      });

      const results = await Promise.all(contributionPromises);
      setGroupTotal(totalFund);
      setMemberPerformance(results.sort((a, b) => b.amount - a.amount));
      setLoading(false);
    });

    return () => unsubscribe();
  }, [profile]);

  if (profile?.role !== 'admin') {
    return <div className="p-8 text-center font-bold text-destructive">Unauthorized Access</div>;
  }

  if (loading) {
    return (
      <div className="h-[60vh] flex flex-col items-center justify-center gap-4">
        <Loader2 className="h-10 w-10 text-primary animate-spin" />
        <p className="text-xs font-bold text-muted-foreground uppercase tracking-widest animate-pulse">Calculating Group Shares...</p>
      </div>
    );
  }

  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 text-center md:text-left bg-white p-8 rounded-[32px] shadow-sm border border-primary/5">
        <div className="space-y-2">
          <h2 className="text-4xl font-headline font-black text-primary tracking-tighter uppercase leading-none">Group Shares</h2>
          <div className="flex items-center justify-center md:justify-start gap-2">
            <PieChart className="h-4 w-4 text-primary" />
            <p className="text-[10px] font-black text-muted-foreground uppercase tracking-widest">Global Financial Distribution • {new Date().getFullYear()}</p>
          </div>
        </div>
        <div className="bg-primary px-8 py-4 rounded-[24px] text-white shadow-xl shadow-primary/20">
          <p className="text-[10px] font-black uppercase tracking-[0.2em] opacity-70 mb-1">Total Group Fund</p>
          <p className="text-3xl font-black font-headline tracking-tighter">KSH {groupTotal.toLocaleString()}</p>
        </div>
      </div>

      <div className="grid gap-8 lg:grid-cols-7">
        <Card className="lg:col-span-4 border-none shadow-2xl rounded-[40px] bg-white overflow-hidden">
          <CardHeader className="p-8 pb-0">
            <div className="flex items-center justify-between">
              <div>
                <CardTitle className="font-headline text-2xl font-black uppercase tracking-tighter">Performance Comparison</CardTitle>
                <CardDescription className="text-[10px] font-bold uppercase tracking-widest">Member contribution audit</CardDescription>
              </div>
              <TrendingUp className="h-8 w-8 text-secondary opacity-50" />
            </div>
          </CardHeader>
          <CardContent className="p-8 h-[400px]">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={memberPerformance}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                <XAxis 
                  dataKey="name" 
                  axisLine={false} 
                  tickLine={false} 
                  tick={{fill: '#64748b', fontSize: 10, fontWeight: 800}} 
                  dy={15} 
                />
                <YAxis 
                  axisLine={false} 
                  tickLine={false} 
                  tick={{fill: '#64748b', fontSize: 10, fontWeight: 800}} 
                />
                <Tooltip 
                  cursor={{fill: '#f8fafc'}}
                  contentStyle={{ borderRadius: '16px', border: 'none', boxShadow: '0 20px 25px -5px rgb(0 0 0 / 0.1)', padding: '12px' }}
                />
                <Bar dataKey="amount" fill="#2A47C1" radius={[8, 8, 0, 0]} barSize={40}>
                   {memberPerformance.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={index % 2 === 0 ? '#2A47C1' : '#4FB5F7'} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        <Card className="lg:col-span-3 border-none shadow-2xl rounded-[40px] bg-white flex flex-col">
          <CardHeader className="p-8">
            <CardTitle className="font-headline text-2xl font-black uppercase tracking-tighter">Share Breakdown</CardTitle>
            <CardDescription className="text-[10px] font-bold uppercase tracking-widest">Percentage of total group fund</CardDescription>
          </CardHeader>
          <CardContent className="px-8 pb-8 space-y-4">
            {memberPerformance.map((member, i) => {
              const percentage = groupTotal > 0 ? (member.amount / groupTotal) * 100 : 0;
              return (
                <div key={i} className="flex items-center justify-between p-4 rounded-2xl bg-muted/30 hover:bg-muted/50 transition-colors group">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-white flex items-center justify-center overflow-hidden border border-primary/5">
                      {member.imageUrl ? (
                        <img src={member.imageUrl} alt={member.name} className="w-full h-full object-cover" />
                      ) : (
                        <span className="text-xs font-black text-primary">{member.name.charAt(0)}</span>
                      )}
                    </div>
                    <div>
                      <p className="text-xs font-black tracking-tight">{member.name}</p>
                      <p className="text-[8px] font-bold text-muted-foreground uppercase">{member.role}</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="text-sm font-black text-primary font-headline">{percentage.toFixed(1)}%</p>
                    <p className="text-[8px] font-bold text-muted-foreground uppercase">KSH {member.amount.toLocaleString()}</p>
                  </div>
                </div>
              );
            })}
            {memberPerformance.length === 0 && (
              <div className="text-center py-10">
                <Users className="h-10 w-10 text-muted-foreground mx-auto opacity-20" />
                <p className="text-[10px] font-bold text-muted-foreground uppercase mt-4">No member data available</p>
              </div>
            )}
          </CardContent>
        </Card>
      </div>

      <Card className="border-none shadow-2xl rounded-[40px] bg-white overflow-hidden">
        <CardHeader className="p-8 bg-muted/30 border-b">
          <CardTitle className="text-2xl font-black uppercase tracking-tighter">Shareholder Registry</CardTitle>
          <CardDescription className="text-[10px] font-bold uppercase tracking-widest">Audit and tracking for fiscal transparency</CardDescription>
        </CardHeader>
        <CardContent className="p-0">
          <Table>
            <TableHeader>
              <TableRow className="hover:bg-transparent border-none">
                <TableHead className="pl-8 font-black uppercase text-[10px] tracking-widest">Member</TableHead>
                <TableHead className="font-black uppercase text-[10px] tracking-widest">Role</TableHead>
                <TableHead className="font-black uppercase text-[10px] tracking-widest">Contribution</TableHead>
                <TableHead className="font-black uppercase text-[10px] tracking-widest">Weightage</TableHead>
                <TableHead className="pr-8 text-right font-black uppercase text-[10px] tracking-widest">Status</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {memberPerformance.map((member, i) => (
                <TableRow key={i} className="hover:bg-primary/5 border-none transition-colors">
                  <TableCell className="pl-8 py-5">
                    <span className="font-black text-sm">{member.name}</span>
                  </TableCell>
                  <TableCell>
                    <Badge variant="outline" className="capitalize text-[10px] font-black border-primary/20 text-primary">
                      {member.role}
                    </Badge>
                  </TableCell>
                  <TableCell className="font-bold text-sm">KSH {member.amount.toLocaleString()}</TableCell>
                  <TableCell>
                    <div className="flex items-center gap-2">
                       <div className="h-1.5 flex-1 bg-muted rounded-full overflow-hidden max-w-[100px]">
                          <div 
                            className="h-full bg-primary" 
                            style={{ width: `${(member.amount / (groupTotal || 1)) * 100}%` }}
                          />
                       </div>
                       <span className="text-[10px] font-black">
                        {((member.amount / (groupTotal || 1)) * 100).toFixed(1)}%
                       </span>
                    </div>
                  </TableCell>
                  <TableCell className="pr-8 text-right">
                    <Badge className="bg-green-500/10 text-green-600 border-green-500/20 text-[8px] font-black uppercase">Active</Badge>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
}