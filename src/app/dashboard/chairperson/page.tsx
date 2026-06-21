
"use client"

import { useState, useEffect } from "react";
import { doc, getDoc, setDoc, onSnapshot } from "firebase/firestore";
import { db } from "@/lib/firebase";
import { useAuth } from "@/context/AuthContext";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Switch } from "@/components/ui/switch";
import { Label } from "@/components/ui/label";
import { useToast } from "@/hooks/use-toast";
import { ShieldCheck, FileText, Save, CheckCircle2, AlertCircle, Loader2 } from "lucide-react";

export default function ChairpersonPage() {
  const { profile } = useAuth();
  const [constitution, setConstitution] = useState("");
  const [isApproved, setIsApproved] = useState(false);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const { toast } = useToast();

  useEffect(() => {
    const docRef = doc(db, "system", "constitution");
    const unsubscribe = onSnapshot(docRef, (docSnap) => {
      if (docSnap.exists()) {
        const data = docSnap.data();
        setConstitution(data.text || "");
        setIsApproved(data.isApproved || false);
      }
      setLoading(false);
    });
    return () => unsubscribe();
  }, []);

  const handleSave = async () => {
    setSaving(true);
    try {
      await setDoc(doc(db, "system", "constitution"), {
        text: constitution,
        isApproved,
        updatedAt: Date.now(),
        updatedBy: profile?.uid
      });
      toast({
        title: "Constitution Updated",
        description: "The governing document and its status have been saved.",
      });
    } catch (error: any) {
      toast({
        title: "Error",
        description: error.message,
        variant: "destructive",
      });
    } finally {
      setSaving(false);
    }
  };

  if (profile?.role !== 'chairperson' && profile?.role !== 'admin') {
    return <div className="p-8 text-center font-bold text-destructive">Access Denied</div>;
  }

  return (
    <div className="space-y-8">
      <div className="space-y-1">
        <h2 className="text-3xl font-headline font-bold text-primary flex items-center gap-3">
          <ShieldCheck className="h-8 w-8 text-secondary" /> Executive Portal
        </h2>
        <p className="text-muted-foreground">Manage the organization's constitution and AI chatbot approval.</p>
      </div>

      <div className="grid gap-6 md:grid-cols-3">
        <Card className="md:col-span-2 border-none shadow-md">
          <CardHeader>
            <CardTitle className="font-headline flex items-center gap-2">
              <FileText className="h-5 w-5 text-primary" /> Constitution Content
            </CardTitle>
            <CardDescription>Paste the group's constitution text here to train the AI chatbot.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <Textarea 
              placeholder="Paste the constitution text here..."
              className="min-h-[400px] font-medium leading-relaxed"
              value={constitution}
              onChange={(e) => setConstitution(e.target.value)}
            />
            <Button onClick={handleSave} disabled={saving} className="w-full font-bold h-12">
              {saving ? <Loader2 className="animate-spin mr-2 h-4 w-4" /> : <Save className="mr-2 h-4 w-4" />}
              Save & Synchronize AI
            </Button>
          </CardContent>
        </Card>

        <Card className="border-none shadow-md bg-primary/5 border-primary/20 h-fit">
          <CardHeader>
            <CardTitle className="font-headline">Chatbot Controls</CardTitle>
            <CardDescription>Authorize AI responses for members.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="flex items-center justify-between p-4 bg-white rounded-xl border">
              <div className="space-y-0.5">
                <Label className="text-sm font-bold">Approved Status</Label>
                <p className="text-[10px] text-muted-foreground uppercase">Enable Chatbot visibility</p>
              </div>
              <Switch 
                checked={isApproved} 
                onCheckedChange={setIsApproved} 
              />
            </div>

            <div className={`p-4 rounded-xl flex items-start gap-3 border ${isApproved ? 'bg-green-50 border-green-200 text-green-700' : 'bg-amber-50 border-amber-200 text-amber-700'}`}>
              {isApproved ? <CheckCircle2 className="h-5 w-5 shrink-0" /> : <AlertCircle className="h-5 w-5 shrink-0" />}
              <div>
                <p className="text-xs font-bold uppercase tracking-tight">Current Status</p>
                <p className="text-xs mt-1">
                  {isApproved 
                    ? "The AI chatbot is active on the landing page and ready to answer queries." 
                    : "The chatbot is in 'Waiting' mode. Users will see an approval notice."
                  }
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
