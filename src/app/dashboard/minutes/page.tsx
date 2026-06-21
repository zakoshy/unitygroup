"use client"

import { useState, useEffect } from "react";
import { collection, query, onSnapshot, addDoc, orderBy } from "firebase/firestore";
import { db } from "@/lib/firebase";
import { useAuth } from "@/context/AuthContext";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Input } from "@/components/ui/input";
import { useToast } from "@/hooks/use-toast";
import { FileText, Sparkles, Loader2, Download, Clock } from "lucide-react";
import { generateMeetingMinutes } from "@/ai/flows/generate-meeting-minutes";
import { Badge } from "@/components/ui/badge";

export default function MinutesPage() {
  const { profile } = useAuth();
  const [minutes, setMinutes] = useState<any[]>([]);
  const [roughNotes, setRoughNotes] = useState("");
  const [processing, setProcessing] = useState(false);
  const { toast } = useToast();

  useEffect(() => {
    const q = query(collection(db, "minutes"), orderBy("createdAt", "desc"));
    const unsubscribe = onSnapshot(q, (snapshot) => {
      setMinutes(snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() })));
    });
    return () => unsubscribe();
  }, []);

  const handleProcessMinutes = async () => {
    if (!roughNotes.trim()) return;
    setProcessing(true);
    try {
      const result = await generateMeetingMinutes({ roughNotes });
      
      await addDoc(collection(db, "minutes"), {
        ...result,
        processedFrom: roughNotes,
        createdBy: profile?.uid,
        createdAt: Date.now(),
      });

      setRoughNotes("");
      toast({
        title: "Minutes Generated",
        description: "AI has successfully processed and published the minutes.",
      });
    } catch (error: any) {
      toast({
        title: "AI Processing Error",
        description: error.message,
        variant: "destructive",
      });
    } finally {
      setProcessing(false);
    }
  };

  return (
    <div className="space-y-8">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="space-y-1">
          <h2 className="text-3xl font-headline font-bold text-primary flex items-center gap-3">
            <FileText className="h-8 w-8" /> Meeting Minutes
          </h2>
          <p className="text-muted-foreground">Historical records and AI-generated session summaries.</p>
        </div>
      </div>

      {profile?.role === 'secretary' && (
        <Card className="border-primary/20 bg-primary/5 shadow-md">
          <CardHeader>
            <CardTitle className="font-headline flex items-center gap-2">
              <Sparkles className="h-5 w-5 text-primary" /> AI Agenda Architect
            </CardTitle>
            <CardDescription>Paste your rough meeting notes and let AI structure them professionally.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <Textarea 
              placeholder="Ex: Start 2PM. John presented finance. Sarah discussed next event. Agreed on $50 fee. Next meeting Dec 5."
              value={roughNotes}
              onChange={(e) => setRoughNotes(e.target.value)}
              className="min-h-[120px] bg-white"
            />
            <Button 
              onClick={handleProcessMinutes} 
              disabled={processing || !roughNotes}
              className="w-full md:w-auto font-bold"
            >
              {processing ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  Processing Notes...
                </>
              ) : (
                <>
                  <Sparkles className="mr-2 h-4 w-4" />
                  Generate & Publish Minutes
                </>
              )}
            </Button>
          </CardContent>
        </Card>
      )}

      <div className="grid gap-6">
        {minutes.map((m) => (
          <Card key={m.id} className="border-none shadow-md overflow-hidden hover:shadow-lg transition-all group">
            <div className="h-2 bg-primary group-hover:bg-secondary transition-colors" />
            <CardHeader className="flex flex-row items-start justify-between">
              <div>
                <CardTitle className="font-headline text-xl">{m.title}</CardTitle>
                <CardDescription className="flex items-center gap-2 mt-1">
                  <Clock className="h-3 w-3" /> Published on {new Date(m.createdAt).toLocaleDateString()}
                </CardDescription>
              </div>
              <Badge variant="outline" className="font-bold border-primary text-primary">Official</Badge>
            </CardHeader>
            <CardContent className="space-y-6">
              {m.attendees && (
                <div>
                  <h4 className="font-bold text-sm mb-2 uppercase tracking-wider text-muted-foreground">Attendees</h4>
                  <div className="flex flex-wrap gap-2">
                    {m.attendees.map((a: string) => (
                      <Badge key={a} variant="secondary" className="rounded-md font-medium">{a}</Badge>
                    ))}
                  </div>
                </div>
              )}

              {m.agendaItems && (
                <div className="space-y-6">
                   <h4 className="font-bold text-sm uppercase tracking-wider text-muted-foreground">Discussion Points</h4>
                   {m.agendaItems.map((item: any, idx: number) => (
                     <div key={idx} className="p-4 rounded-xl bg-muted/30 border border-muted-foreground/5 space-y-3">
                       <h5 className="font-bold text-primary flex items-center gap-2">
                         <div className="w-6 h-6 rounded-full bg-primary text-white text-[10px] flex items-center justify-center font-bold">
                           {idx + 1}
                         </div>
                         {item.item}
                       </h5>
                       <p className="text-sm leading-relaxed text-muted-foreground">{item.discussion}</p>
                       
                       {item.decisions && item.decisions.length > 0 && (
                         <div className="pt-2">
                           <p className="text-xs font-bold text-secondary uppercase tracking-tight mb-2">Decisions Made:</p>
                           <ul className="list-disc list-inside text-sm text-foreground space-y-1">
                             {item.decisions.map((d: string, dIdx: number) => <li key={dIdx}>{d}</li>)}
                           </ul>
                         </div>
                       )}

                       {item.actionItems && item.actionItems.length > 0 && (
                         <div className="pt-2">
                           <p className="text-xs font-bold text-primary uppercase tracking-tight mb-2">Action Items:</p>
                           <div className="grid gap-2 sm:grid-cols-2">
                              {item.actionItems.map((action: any, aIdx: number) => (
                                <div key={aIdx} className="bg-white p-3 rounded-lg border text-sm flex flex-col justify-between">
                                  <span className="font-medium">{action.description}</span>
                                  <div className="mt-2 flex items-center justify-between border-t pt-2 border-muted">
                                    <span className="text-[10px] uppercase text-muted-foreground">Assigned to:</span>
                                    <span className="text-[10px] font-bold">{action.assignedTo}</span>
                                  </div>
                                </div>
                              ))}
                           </div>
                         </div>
                       )}
                     </div>
                   ))}
                </div>
              )}
              
              {m.nextMeeting && (
                <div className="mt-6 p-4 rounded-xl bg-primary text-white flex flex-col md:flex-row items-center justify-between gap-4">
                  <div className="flex items-center gap-3">
                    <Calendar className="h-6 w-6 text-secondary" />
                    <div>
                      <p className="text-xs text-white/70 uppercase font-bold tracking-widest">Next Meeting Schedule</p>
                      <p className="font-headline font-bold">{new Date(m.nextMeeting.date).toLocaleString()}</p>
                    </div>
                  </div>
                  <Badge variant="outline" className="border-white/20 text-white hover:bg-white/10">Location: {m.nextMeeting.location || 'Online'}</Badge>
                </div>
              )}
            </CardContent>
          </Card>
        ))}

        {minutes.length === 0 && (
          <div className="text-center py-20 bg-muted/20 rounded-2xl border-2 border-dashed border-muted">
            <FileText className="h-12 w-12 text-muted-foreground mx-auto mb-4 opacity-50" />
            <p className="text-muted-foreground font-medium">No meeting minutes found.</p>
          </div>
        )}
      </div>
    </div>
  );
}