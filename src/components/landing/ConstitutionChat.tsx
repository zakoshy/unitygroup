
"use client"

import { useState, useEffect, useRef } from "react";
import { doc, onSnapshot } from "firebase/firestore";
import { db } from "@/lib/firebase";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { MessageCircle, X, Send, Sparkles, Loader2, Info } from "lucide-react";
import { askConstitution } from "@/ai/flows/constitution-chat";

export default function ConstitutionChat() {
  const [isOpen, setIsOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [messages, setMessages] = useState<{ role: 'user' | 'ai', content: string }[]>([]);
  const [isApproved, setIsApproved] = useState(false);
  const [constitutionText, setConstitutionText] = useState("");
  const [loading, setLoading] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const unsubscribe = onSnapshot(doc(db, "system", "constitution"), (docSnap) => {
      if (docSnap.exists()) {
        const data = docSnap.data();
        setIsApproved(data.isApproved || false);
        setConstitutionText(data.text || "");
      }
    });
    return () => unsubscribe();
  }, []);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages]);

  const handleSend = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!query.trim()) return;

    const userMessage = query;
    setMessages(prev => [...prev, { role: 'user', content: userMessage }]);
    setQuery("");

    if (!isApproved) {
      setMessages(prev => [...prev, { role: 'ai', content: "Waiting for chairperson approval for it to be ready. Please check back later." }]);
      return;
    }

    setLoading(true);
    try {
      const { answer } = await askConstitution({ 
        question: userMessage, 
        constitutionText 
      });
      setMessages(prev => [...prev, { role: 'ai', content: answer }]);
    } catch (error) {
      setMessages(prev => [...prev, { role: 'ai', content: "I'm having trouble processing that right now. Please try again." }]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed bottom-6 right-6 z-[100] font-body">
      {!isOpen ? (
        <Button 
          onClick={() => setIsOpen(true)}
          className="h-14 w-14 rounded-full shadow-2xl hover:scale-110 transition-transform bg-primary"
        >
          <MessageCircle className="h-7 w-7" />
          <span className="absolute -top-1 -right-1 flex h-4 w-4">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-secondary opacity-75"></span>
            <span className="relative inline-flex rounded-full h-4 w-4 bg-secondary"></span>
          </span>
        </Button>
      ) : (
        <Card className="w-[350px] sm:w-[400px] h-[500px] shadow-2xl border-primary/20 flex flex-col overflow-hidden animate-in slide-in-from-bottom-4">
          <CardHeader className="bg-primary text-white p-4 flex flex-row items-center justify-between">
            <div className="flex items-center gap-2">
              <div className="bg-white/20 p-2 rounded-lg">
                <Sparkles className="h-4 w-4 text-secondary" />
              </div>
              <div>
                <CardTitle className="text-sm font-black uppercase tracking-tighter">Constitution AI</CardTitle>
                <p className="text-[10px] font-bold text-white/60 tracking-widest uppercase">Unity Group Advisor</p>
              </div>
            </div>
            <Button variant="ghost" size="icon" onClick={() => setIsOpen(false)} className="text-white hover:bg-white/10">
              <X className="h-5 w-5" />
            </Button>
          </CardHeader>
          
          <CardContent className="flex-1 overflow-y-auto p-4 space-y-4 bg-slate-50" ref={scrollRef}>
            <div className="flex items-start gap-2">
              <div className="bg-primary text-white p-3 rounded-2xl rounded-tl-none text-xs font-medium shadow-sm">
                Hello! I am the Unity Advisor. Ask me anything about our constitution.
              </div>
            </div>
            
            {messages.map((m, i) => (
              <div key={i} className={`flex ${m.role === 'user' ? 'justify-end' : 'justify-start'} animate-in fade-in duration-300`}>
                <div className={`max-w-[80%] p-3 rounded-2xl text-xs font-medium shadow-sm ${
                  m.role === 'user' 
                    ? 'bg-secondary text-white rounded-tr-none' 
                    : 'bg-white text-primary rounded-tl-none border border-primary/5'
                }`}>
                  {m.content}
                </div>
              </div>
            ))}
            {loading && (
              <div className="flex justify-start">
                <div className="bg-white p-3 rounded-2xl rounded-tl-none border border-primary/5 shadow-sm">
                  <Loader2 className="h-4 w-4 animate-spin text-primary" />
                </div>
              </div>
            )}
          </CardContent>

          <div className="p-4 bg-white border-t">
            {!isApproved && (
              <div className="mb-2 p-2 bg-amber-50 border border-amber-200 rounded-lg flex items-center gap-2">
                <Info className="h-3 w-3 text-amber-600" />
                <span className="text-[10px] font-bold text-amber-700 uppercase">Awaiting Approval</span>
              </div>
            )}
            <form onSubmit={handleSend} className="flex gap-2">
              <Input 
                placeholder="Ask a question..."
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                className="rounded-xl border-none bg-muted/50 focus-visible:ring-primary h-10 text-xs"
              />
              <Button type="submit" size="icon" className="rounded-xl h-10 w-10 shrink-0" disabled={!query.trim() || loading}>
                <Send className="h-4 w-4" />
              </Button>
            </form>
          </div>
        </Card>
      )}
    </div>
  );
}
