"use client"

import { useState } from "react";
import { doc, updateDoc } from "firebase/firestore";
import { db } from "@/lib/firebase";
import { useAuth } from "@/context/AuthContext";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useToast } from "@/hooks/use-toast";
import { User, Phone, Mail, BadgeCheck, Camera, Loader2 } from "lucide-react";

export default function ProfilePage() {
  const { profile } = useAuth();
  const [phone, setPhone] = useState(profile?.phone || "");
  const [imageUrl, setImageUrl] = useState(profile?.imageUrl || "");
  const [updating, setUpdating] = useState(false);
  const { toast } = useToast();

  const handleUpdate = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!profile) return;
    setUpdating(true);
    try {
      await updateDoc(doc(db, "users", profile.uid), {
        phone,
        imageUrl,
      });
      toast({
        title: "Profile Updated",
        description: "Your contact details have been successfully saved.",
      });
    } catch (error: any) {
      toast({
        title: "Update Failed",
        description: error.message,
        variant: "destructive",
      });
    } finally {
      setUpdating(false);
    }
  };

  if (!profile) return null;

  return (
    <div className="space-y-8 max-w-2xl">
      <div className="space-y-1">
        <h2 className="text-3xl font-headline font-bold text-primary flex items-center gap-3">
          <User className="h-8 w-8" /> My Profile
        </h2>
        <p className="text-muted-foreground">Manage your personal information and contact settings.</p>
      </div>

      <Card className="border-none shadow-md overflow-hidden">
        <div className="h-32 bg-primary relative">
          <div className="absolute -bottom-12 left-8 p-1 bg-white rounded-2xl shadow-lg ring-4 ring-white">
            <div className="w-24 h-24 rounded-xl bg-secondary flex items-center justify-center text-primary text-4xl font-bold font-headline overflow-hidden">
              {imageUrl ? <img src={imageUrl} alt="Profile" className="w-full h-full object-cover" /> : profile.name.charAt(0)}
            </div>
          </div>
        </div>
        <CardHeader className="pt-16 pb-4">
          <div className="flex items-center justify-between">
            <CardTitle className="text-2xl font-headline">{profile.name}</CardTitle>
            <div className="flex items-center gap-1.5 px-3 py-1 bg-primary/10 text-primary text-xs font-bold rounded-full border border-primary/20 uppercase tracking-wider">
              <BadgeCheck className="h-3.5 w-3.5" /> {profile.role}
            </div>
          </div>
          <CardDescription className="text-muted-foreground flex items-center gap-2">
            <Mail className="h-3.5 w-3.5" /> {profile.email}
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          <form onSubmit={handleUpdate} className="space-y-6">
            <div className="grid gap-4 md:grid-cols-2">
              <div className="space-y-2">
                <Label htmlFor="phone">Phone Number</Label>
                <div className="relative">
                  <Phone className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                  <Input 
                    id="phone"
                    value={phone} 
                    onChange={(e) => setPhone(e.target.value)} 
                    placeholder="Enter phone number" 
                    className="pl-10"
                  />
                </div>
              </div>
              <div className="space-y-2">
                <Label htmlFor="imageUrl">Profile Image URL</Label>
                <div className="relative">
                  <Camera className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                  <Input 
                    id="imageUrl"
                    value={imageUrl} 
                    onChange={(e) => setImageUrl(e.target.value)} 
                    placeholder="https://example.com/photo.jpg" 
                    className="pl-10"
                  />
                </div>
              </div>
            </div>
            <Button type="submit" className="w-full font-bold h-11" disabled={updating}>
              {updating ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : "Save Changes"}
            </Button>
          </form>
        </CardContent>
      </Card>

      <Card className="border-none shadow-md">
        <CardHeader>
          <CardTitle className="text-lg font-headline">Account Security</CardTitle>
          <CardDescription>Role and authentication details managed by System Admin.</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex items-center justify-between p-3 rounded-lg bg-muted/30">
            <span className="text-sm font-medium text-muted-foreground">Current Role</span>
            <span className="text-sm font-bold capitalize">{profile.role}</span>
          </div>
          <div className="flex items-center justify-between p-3 rounded-lg bg-muted/30">
            <span className="text-sm font-medium text-muted-foreground">Account Created</span>
            <span className="text-sm font-bold">{new Date(profile.createdAt).toLocaleDateString()}</span>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}