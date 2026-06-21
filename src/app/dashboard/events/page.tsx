
"use client"

import { useState, useEffect } from "react";
import { collection, query, onSnapshot, addDoc, orderBy, serverTimestamp } from "firebase/firestore";
import { db } from "@/lib/firebase";
import { useAuth } from "@/context/AuthContext";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { useToast } from "@/hooks/use-toast";
import { Calendar, Plus, MapPin, Clock, Users, Loader2 } from "lucide-react";
import { Badge } from "@/components/ui/badge";

export default function EventsPage() {
  const { profile } = useAuth();
  const [events, setEvents] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [showAddForm, setShowAddForm] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const { toast } = useToast();

  const [formData, setFormData] = useState({
    title: "",
    description: "",
    date: "",
    location: "",
    capacity: ""
  });

  useEffect(() => {
    const q = query(collection(db, "events"), orderBy("createdAt", "desc"));
    const unsubscribe = onSnapshot(q, (snapshot) => {
      setEvents(snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() })));
      setLoading(false);
    });
    return () => unsubscribe();
  }, []);

  const handleAddEvent = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    try {
      await addDoc(collection(db, "events"), {
        ...formData,
        capacity: parseInt(formData.capacity) || 0,
        createdBy: profile?.uid,
        createdAt: Date.now()
      });
      setShowAddForm(false);
      setFormData({ title: "", description: "", date: "", location: "", capacity: "" });
      toast({ title: "Event Created", description: "New session has been published." });
    } catch (error: any) {
      toast({ title: "Error", description: error.message, variant: "destructive" });
    } finally {
      setSubmitting(false);
    }
  };

  const isCoordinator = profile?.role === 'coordinator' || profile?.role === 'admin';

  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between">
        <div className="space-y-1">
          <h2 className="text-3xl font-headline font-bold text-primary flex items-center gap-3">
            <Calendar className="h-8 w-8" /> Event Coordinator
          </h2>
          <p className="text-muted-foreground">Plan and manage upcoming group sessions and summits.</p>
        </div>
        {isCoordinator && (
          <Button onClick={() => setShowAddForm(!showAddForm)} className="font-bold">
            {showAddForm ? "Cancel" : <><Plus className="mr-2 h-4 w-4" /> New Event</>}
          </Button>
        )}
      </div>

      {showAddForm && (
        <Card className="border-primary/20 shadow-lg animate-in slide-in-from-top duration-300">
          <CardHeader>
            <CardTitle className="font-headline">Create Session</CardTitle>
            <CardDescription>Fill in the details to schedule a new organizational event.</CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleAddEvent} className="space-y-4">
              <div className="grid gap-4 md:grid-cols-2">
                <div className="space-y-2">
                  <Label htmlFor="title">Event Title</Label>
                  <Input 
                    id="title" 
                    required 
                    value={formData.title} 
                    onChange={e => setFormData({...formData, title: e.target.value})} 
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="date">Date & Time</Label>
                  <Input 
                    id="date" 
                    type="datetime-local" 
                    required 
                    value={formData.date} 
                    onChange={e => setFormData({...formData, date: e.target.value})} 
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="location">Location</Label>
                  <Input 
                    id="location" 
                    required 
                    placeholder="Physical address or Zoom link"
                    value={formData.location} 
                    onChange={e => setFormData({...formData, location: e.target.value})} 
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="capacity">Capacity (Optional)</Label>
                  <Input 
                    id="capacity" 
                    type="number" 
                    value={formData.capacity} 
                    onChange={e => setFormData({...formData, capacity: e.target.value})} 
                  />
                </div>
              </div>
              <div className="space-y-2">
                <Label htmlFor="description">Description</Label>
                <Textarea 
                  id="description" 
                  required 
                  rows={3}
                  value={formData.description} 
                  onChange={e => setFormData({...formData, description: e.target.value})} 
                />
              </div>
              <Button type="submit" disabled={submitting} className="w-full font-bold">
                {submitting ? <Loader2 className="animate-spin mr-2 h-4 w-4" /> : "Publish Event"}
              </Button>
            </form>
          </CardContent>
        </Card>
      )}

      <div className="grid gap-6 md:grid-cols-2">
        {events.map((event) => (
          <Card key={event.id} className="border-none shadow-md hover:shadow-lg transition-all">
            <CardHeader className="pb-3">
              <div className="flex items-start justify-between">
                <CardTitle className="font-headline text-xl">{event.title}</CardTitle>
                <Badge variant="secondary" className="font-bold">Scheduled</Badge>
              </div>
              <CardDescription className="line-clamp-2 mt-2">{event.description}</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-2 gap-4 text-sm text-muted-foreground">
                <div className="flex items-center gap-2">
                  <Clock className="h-4 w-4 text-primary" />
                  {new Date(event.date).toLocaleString()}
                </div>
                <div className="flex items-center gap-2">
                  <MapPin className="h-4 w-4 text-primary" />
                  {event.location}
                </div>
                {event.capacity > 0 && (
                  <div className="flex items-center gap-2">
                    <Users className="h-4 w-4 text-primary" />
                    Capacity: {event.capacity}
                  </div>
                )}
              </div>
            </CardContent>
          </Card>
        ))}

        {!loading && events.length === 0 && (
          <div className="col-span-full py-20 text-center bg-muted/20 rounded-2xl border-2 border-dashed border-muted">
            <Calendar className="h-12 w-12 text-muted-foreground mx-auto mb-4 opacity-50" />
            <p className="text-muted-foreground font-medium">No events currently scheduled.</p>
          </div>
        )}
      </div>
    </div>
  );
}
