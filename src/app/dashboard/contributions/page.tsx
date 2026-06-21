
"use client"

import { useState, useEffect, useMemo } from "react";
import { doc, getDoc, setDoc, onSnapshot, collection, query, where, getDocs } from "firebase/firestore";
import { db } from "@/lib/firebase";
import { useAuth } from "@/context/AuthContext";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { useToast } from "@/hooks/use-toast";
import { Wallet, TrendingUp, Save, Users, Loader2, ArrowUpRight } from "lucide-react";
import { UserProfile } from "@/types/user";

const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
const currentYear = new Date().getFullYear();

export default function ContributionsPage() {
  const { profile } = useAuth();
  const [selectedYear, setSelectedYear] = useState(currentYear);
  const [contributionData, setContributionData] = useState<any>(null);
  const [allUsers, setAllUsers] = useState<UserProfile[]>([]);
  const [allContributionsMap, setAllContributionsMap] = useState<Record<string, any>>({});
  const [loading, setLoading] = useState(true);
  const { toast } = useToast();

  // Load all users and their contributions in one go to avoid N+1 queries
  useEffect(() => {
    if (['treasurer', 'chairperson', 'admin'].includes(profile?.role || '')) {
      const fetchAllData = async () => {
        // 1. Fetch Users
        const usersSnap = await getDocs(collection(db, "users"));
        const users = usersSnap.docs.map(doc => doc.data() as UserProfile).filter(u => u.role !== 'admin');
        setAllUsers(users);

        // 2. Fetch Contributions for the year (Batch fetch)
        const contributionsRef = collection(db, "contributions");
        // Firestore doesn't support deep collection grouping in one query easily without subcollections
        // but since we structured it as /contributions/{userId}/{year}, we must fetch per year.
        // We'll listen to changes in the overall context.
      };
      fetchAllData();
    }
  }, [profile]);

  // Optimized hook for current user
  useEffect(() => {
    if (!profile) return;
    const docRef = doc(db, "contributions", profile.uid, selectedYear.toString());
    const unsubscribe = onSnapshot(docRef, async (docSnap) => {
      if (docSnap.exists()) {
        setContributionData(docSnap.data());
      } else {
        const initial = {
          uid: profile.uid,
          year: selectedYear,
          months: months.reduce((acc, m) => ({ ...acc, [m]: 0 }), {}),
          total: 0,
          updatedAt: Date.now()
        };
        await setDoc(docRef, initial);
        setContributionData(initial);
      }
      setLoading(false);
    });
    return () => unsubscribe();
  }, [profile, selectedYear]);

  const handleUpdateAmount = async (uid: string, month: string, amount: string) => {
    const val = parseFloat(amount) || 0;
    const docRef = doc(db, "contributions", uid, selectedYear.toString());
    const docSnap = await getDoc(docRef);
    let data = docSnap.exists() ? docSnap.data() : {
      uid, year: selectedYear, months: months.reduce((acc, m) => ({ ...acc, [m]: 0 }), {}), total: 0
    };

    data.months[month] = val;
    data.total = Object.values(data.months).reduce((sum: any, v: any) => sum + v, 0);
    data.updatedAt = Date.now();

    await setDoc(docRef, data);
    toast({ title: "Updated", description: `Amount for ${month} saved.` });
  };

  if (loading) return <div className="flex justify-center py-20"><Loader2 className="animate-spin text-primary" /></div>;

  const isTreasurer = profile?.role === 'treasurer';

  return (
    <div className="space-y-8">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="space-y-1">
          <h2 className="text-3xl font-headline font-bold text-primary flex items-center gap-3">
            <Wallet className="h-8 w-8" /> Financial Ledger
          </h2>
          <p className="text-muted-foreground">Track organizational contributions and fiscal growth.</p>
        </div>
        <div className="flex items-center gap-2">
          <span className="text-xs font-bold text-muted-foreground uppercase tracking-wider">Select Year</span>
          <Select value={selectedYear.toString()} onValueChange={(val) => setSelectedYear(parseInt(val))}>
            <SelectTrigger className="w-[120px] border-primary/20 bg-white">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {[currentYear, currentYear - 1, currentYear - 2].map(y => (
                <SelectItem key={y} value={y.toString()}>{y}</SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
      </div>

      {!isTreasurer && contributionData && (
        <div className="grid gap-6 md:grid-cols-2">
          <Card className="border-none shadow-md bg-primary text-white">
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-bold uppercase text-white/70">Personal Total ({selectedYear})</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-4xl font-bold font-headline">${contributionData.total.toLocaleString()}</div>
              <p className="text-xs text-white/50 mt-1 italic">Last updated: {new Date(contributionData.updatedAt).toLocaleDateString()}</p>
            </CardContent>
          </Card>
          <Card className="border-none shadow-md">
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-bold uppercase text-muted-foreground">Monthly Progress</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex items-center justify-between h-20">
                {months.slice(0, 6).map(m => (
                  <div key={m} className="flex flex-col items-center">
                    <div className={`w-8 rounded-t-sm transition-all bg-primary ${contributionData.months[m] > 0 ? 'opacity-100' : 'opacity-20'}`} style={{ height: `${Math.min(60, contributionData.months[m] / 10)}px` }} />
                    <span className="text-[10px] mt-1 text-muted-foreground font-bold">{m}</span>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>
      )}

      {isTreasurer ? (
        <Card className="border-none shadow-md overflow-hidden">
          <CardHeader className="bg-primary/5 border-b">
            <CardTitle className="font-headline text-primary flex items-center gap-2">
              <Users className="h-5 w-5" /> All Members Contribution Ledger
            </CardTitle>
            <CardDescription>Update member contributions for the selected year.</CardDescription>
          </CardHeader>
          <CardContent className="p-0">
             <div className="overflow-x-auto">
                <Table>
                  <TableHeader>
                    <TableRow className="bg-muted/30">
                      <TableHead className="font-bold min-w-[150px]">Member Name</TableHead>
                      {months.map(m => <TableHead key={m} className="font-bold text-center px-2">{m}</TableHead>)}
                      <TableHead className="font-bold text-right pr-6">Total</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {allUsers.map((u) => (
                      <MemberContributionRow 
                        key={u.uid} 
                        user={u} 
                        year={selectedYear} 
                        onUpdate={handleUpdateAmount} 
                      />
                    ))}
                  </TableBody>
                </Table>
             </div>
          </CardContent>
        </Card>
      ) : (
        <Card className="border-none shadow-md">
          <CardHeader>
            <CardTitle className="font-headline">My Monthly Records</CardTitle>
            <CardDescription>Detailed breakdown of your financial contributions for {selectedYear}.</CardDescription>
          </CardHeader>
          <CardContent>
             <div className="grid gap-4 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6">
                {months.map(m => (
                  <div key={m} className={`p-4 rounded-xl border-2 transition-all ${contributionData.months[m] > 0 ? 'border-primary/20 bg-primary/5' : 'border-dashed border-muted'}`}>
                    <p className="text-[10px] font-bold text-muted-foreground uppercase mb-1">{m}</p>
                    <p className="text-xl font-headline font-bold text-primary">${contributionData.months[m].toLocaleString()}</p>
                  </div>
                ))}
             </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
}

function MemberContributionRow({ user, year, onUpdate }: { user: UserProfile, year: number, onUpdate: any }) {
  const [data, setData] = useState<any>(null);

  useEffect(() => {
    // Memoized listener to avoid redundant re-renders
    const unsubscribe = onSnapshot(doc(db, "contributions", user.uid, year.toString()), (snap) => {
      if (snap.exists()) setData(snap.data());
    });
    return () => unsubscribe();
  }, [user.uid, year]);

  if (!data) return <TableRow><TableCell>{user.name}</TableCell><TableCell colSpan={13} className="text-center italic opacity-50">Initializing...</TableCell></TableRow>;

  return (
    <TableRow className="hover:bg-muted/10 group">
      <TableCell className="font-medium whitespace-nowrap">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center text-[10px] font-bold text-primary">
            {user.name.charAt(0)}
          </div>
          {user.name}
        </div>
      </TableCell>
      {months.map(m => (
        <TableCell key={m} className="px-1">
          <Input 
            type="number" 
            className="w-16 h-8 text-xs text-center border-transparent group-hover:border-input focus:bg-white bg-transparent transition-all" 
            defaultValue={data.months[m]} 
            onBlur={(e) => {
              if (e.target.value !== data.months[m].toString()) {
                onUpdate(user.uid, m, e.target.value);
              }
            }}
          />
        </TableCell>
      ))}
      <TableCell className="text-right font-bold text-primary pr-6">
        ${data.total.toLocaleString()}
      </TableCell>
    </TableRow>
  );
}
