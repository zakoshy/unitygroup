
"use client"

import { useState, useEffect } from "react";
import { doc, getDoc, setDoc, onSnapshot, collection, getDocs } from "firebase/firestore";
import { db } from "@/lib/firebase";
import { useAuth } from "@/context/AuthContext";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Input } from "@/components/ui/input";
import { useToast } from "@/hooks/use-toast";
import { Wallet, Users, Loader2, ArrowUpRight, TrendingUp } from "lucide-react";
import { UserProfile } from "@/types/user";

const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
const MONTHLY_TARGET = 200; // KSH 200

export default function ContributionsPage() {
  const { profile } = useAuth();
  const [currentDate] = useState(new Date());
  const [selectedYear, setSelectedYear] = useState(new Date().getFullYear());
  const [contributionData, setContributionData] = useState<any>(null);
  const [allUsers, setAllUsers] = useState<UserProfile[]>([]);
  const [loading, setLoading] = useState(true);
  const { toast } = useToast();

  // Dynamic years: Current, Previous, and Next (if late in the year)
  const years = [selectedYear - 1, selectedYear, selectedYear + 1].sort((a, b) => b - a);

  useEffect(() => {
    if (['treasurer', 'chairperson', 'admin'].includes(profile?.role || '')) {
      const fetchUsers = async () => {
        const usersSnap = await getDocs(collection(db, "users"));
        const users = usersSnap.docs.map(doc => doc.data() as UserProfile).filter(u => u.role !== 'admin');
        setAllUsers(users);
      };
      fetchUsers();
    }
  }, [profile]);

  useEffect(() => {
    if (!profile) return;
    const docId = `${profile.uid}_${selectedYear}`;
    // Using a path structure compatible with the logic
    const docRef = doc(db, "contributions", profile.uid, selectedYear.toString(), "data");
    
    // We'll standardize to /contributions/{userId}/{year} based on backend.json
    const standardDocRef = doc(db, "contributions", profile.uid, selectedYear.toString());
    
    const unsubscribe = onSnapshot(standardDocRef, async (docSnap) => {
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
        // Auto-initialize if year is current or upcoming
        if (selectedYear >= currentDate.getFullYear()) {
          await setDoc(standardDocRef, initial);
          setContributionData(initial);
        }
      }
      setLoading(false);
    });
    return () => unsubscribe();
  }, [profile, selectedYear, currentDate]);

  const handleUpdateAmount = async (uid: string, month: string, amount: string) => {
    const val = parseFloat(amount) || 0;
    const standardDocRef = doc(db, "contributions", uid, selectedYear.toString());
    const docSnap = await getDoc(standardDocRef);
    
    let data = docSnap.exists() ? docSnap.data() : {
      uid, year: selectedYear, months: months.reduce((acc, m) => ({ ...acc, [m]: 0 }), {}), total: 0
    };

    data.months[month] = val;
    data.total = Object.values(data.months).reduce((sum: any, v: any) => sum + v, 0);
    data.updatedAt = Date.now();

    await setDoc(standardDocRef, data);
    toast({ title: "Ledger Updated", description: `Amount for ${month} saved.` });
  };

  if (loading) return <div className="flex justify-center py-20"><Loader2 className="animate-spin text-primary h-10 w-10" /></div>;

  const isTreasurer = profile?.role === 'treasurer' || profile?.role === 'admin';

  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 bg-white p-6 rounded-[24px] shadow-sm border border-primary/5">
        <div className="space-y-1">
          <h2 className="text-3xl font-headline font-black text-primary flex items-center gap-3 tracking-tighter uppercase">
            <Wallet className="h-8 w-8 text-secondary" /> Financial Ledger
          </h2>
          <p className="text-xs font-bold text-muted-foreground uppercase tracking-widest">Monthly Target: KSH {MONTHLY_TARGET}</p>
        </div>
        <div className="flex items-center gap-3">
          <span className="text-[10px] font-black text-muted-foreground uppercase tracking-widest">Fiscal Year</span>
          <Select value={selectedYear.toString()} onValueChange={(val) => setSelectedYear(parseInt(val))}>
            <SelectTrigger className="w-[140px] border-primary/20 bg-muted/30 rounded-xl h-12 font-bold">
              <SelectValue />
            </SelectTrigger>
            <SelectContent className="rounded-xl border-none shadow-2xl">
              {[currentDate.getFullYear() + 1, currentDate.getFullYear(), currentDate.getFullYear() - 1, currentDate.getFullYear() - 2].map(y => (
                <SelectItem key={y} value={y.toString()} className="font-bold">{y}</SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
      </div>

      {!isTreasurer && contributionData && (
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          <Card className="border-none shadow-2xl bg-primary text-white rounded-[32px] overflow-hidden relative group">
            <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full -mr-16 -mt-16 group-hover:scale-150 transition-transform duration-700" />
            <CardHeader className="pb-2">
              <CardTitle className="text-[10px] font-black uppercase text-white/70 tracking-[0.2em]">Personal Savings ({selectedYear})</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-4xl font-black font-headline tracking-tighter">KSH {contributionData.total.toLocaleString()}</div>
              <p className="text-[10px] text-white/50 mt-2 font-bold uppercase">Target: KSH {MONTHLY_TARGET * 12}</p>
            </CardContent>
          </Card>
          
          <Card className="border-none shadow-xl bg-white rounded-[32px] border-l-8 border-l-secondary">
            <CardHeader className="pb-2">
              <CardTitle className="text-[10px] font-black uppercase text-muted-foreground tracking-[0.2em]">Fiscal Status</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex items-center gap-2">
                <div className="h-2 flex-1 bg-muted rounded-full overflow-hidden">
                  <div 
                    className="h-full bg-secondary transition-all duration-1000" 
                    style={{ width: `${Math.min(100, (contributionData.total / (MONTHLY_TARGET * 12)) * 100)}%` }}
                  />
                </div>
                <span className="text-xs font-black text-secondary">
                  {Math.round((contributionData.total / (MONTHLY_TARGET * 12)) * 100)}%
                </span>
              </div>
              <p className="text-[10px] text-muted-foreground mt-2 font-bold uppercase">Yearly Progress Indicator</p>
            </CardContent>
          </Card>

          <Card className="border-none shadow-xl bg-white rounded-[32px] hidden lg:block">
            <CardHeader className="pb-2">
              <CardTitle className="text-[10px] font-black uppercase text-muted-foreground tracking-[0.2em]">Last Active</CardTitle>
            </CardHeader>
            <CardContent className="flex items-center gap-4">
              <div className="bg-primary/5 p-3 rounded-2xl">
                <TrendingUp className="h-6 w-6 text-primary" />
              </div>
              <div>
                <div className="text-lg font-black">{new Date(contributionData.updatedAt).toLocaleDateString()}</div>
                <p className="text-[10px] font-bold text-muted-foreground uppercase">Ledger Sync Complete</p>
              </div>
            </CardContent>
          </Card>
        </div>
      )}

      {isTreasurer ? (
        <Card className="border-none shadow-2xl overflow-hidden rounded-[32px] bg-white">
          <CardHeader className="bg-primary/5 border-b p-8">
            <div className="flex items-center justify-between">
              <div>
                <CardTitle className="font-headline text-2xl font-black text-primary flex items-center gap-3 uppercase tracking-tighter">
                  <Users className="h-6 w-6 text-secondary" /> Member Audit Ledger
                </CardTitle>
                <CardDescription className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground mt-1">
                  Financial oversight for {selectedYear}
                </CardDescription>
              </div>
              <div className="bg-secondary/10 px-4 py-2 rounded-full border border-secondary/20">
                <span className="text-[10px] font-black text-secondary uppercase">Treasurer Mode Active</span>
              </div>
            </div>
          </CardHeader>
          <CardContent className="p-0">
             <div className="overflow-x-auto">
                <Table>
                  <TableHeader>
                    <TableRow className="bg-muted/30 border-none">
                      <TableHead className="font-black uppercase text-[10px] tracking-widest pl-8">Member Identity</TableHead>
                      {months.map(m => <TableHead key={m} className="font-black uppercase text-[10px] tracking-widest text-center">{m}</TableHead>)}
                      <TableHead className="font-black uppercase text-[10px] tracking-widest text-right pr-8">Grand Total</TableHead>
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
        <Card className="border-none shadow-xl bg-white rounded-[32px]">
          <CardHeader className="p-8">
            <CardTitle className="font-headline text-2xl font-black text-primary uppercase tracking-tighter">My Annual Record</CardTitle>
            <CardDescription className="text-[10px] font-bold uppercase tracking-widest">Monthly contribution history for fiscal {selectedYear}</CardDescription>
          </CardHeader>
          <CardContent className="px-8 pb-8">
             <div className="grid gap-4 grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6">
                {months.map(m => (
                  <div key={m} className={`p-5 rounded-2xl border-2 transition-all group ${contributionData.months[m] >= MONTHLY_TARGET ? 'border-primary/20 bg-primary/5' : 'border-dashed border-muted hover:border-primary/20'}`}>
                    <p className="text-[10px] font-black text-muted-foreground uppercase mb-1 tracking-widest">{m}</p>
                    <p className="text-xl font-headline font-black text-primary tracking-tighter">KSH {contributionData.months[m].toLocaleString()}</p>
                    {contributionData.months[m] < MONTHLY_TARGET && (
                      <div className="mt-2 text-[8px] font-bold text-muted-foreground uppercase">Pending: KSH {MONTHLY_TARGET - contributionData.months[m]}</div>
                    )}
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
    const docRef = doc(db, "contributions", user.uid, year.toString());
    const unsubscribe = onSnapshot(docRef, (snap) => {
      if (snap.exists()) setData(snap.data());
      else {
        setData({ uid: user.uid, year, months: months.reduce((acc, m) => ({ ...acc, [m]: 0 }), {}), total: 0 });
      }
    });
    return () => unsubscribe();
  }, [user.uid, year]);

  if (!data) return null;

  return (
    <TableRow className="hover:bg-primary/5 group border-none transition-colors">
      <TableCell className="pl-8">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-2xl bg-primary/10 flex items-center justify-center text-xs font-black text-primary relative overflow-hidden">
            {user.imageUrl ? (
              <img src={user.imageUrl} alt={user.name} className="w-full h-full object-cover" />
            ) : (
              user.name.charAt(0)
            )}
          </div>
          <div>
            <p className="font-black text-sm tracking-tight">{user.name}</p>
            <p className="text-[8px] font-bold text-muted-foreground uppercase">{user.role}</p>
          </div>
        </div>
      </TableCell>
      {months.map(m => (
        <TableCell key={m} className="px-1 text-center">
          <Input 
            type="number" 
            className="w-20 h-9 text-xs font-bold text-center border-none bg-muted/30 rounded-lg focus-visible:ring-primary focus-visible:bg-white transition-all" 
            defaultValue={data.months[m]} 
            onBlur={(e) => {
              const val = parseFloat(e.target.value) || 0;
              if (val !== data.months[m]) {
                onUpdate(user.uid, m, e.target.value);
              }
            }}
          />
        </TableCell>
      ))}
      <TableCell className="text-right pr-8">
        <div className="text-sm font-black text-primary font-headline tracking-tighter">KSH {data.total.toLocaleString()}</div>
      </TableCell>
    </TableRow>
  );
}
