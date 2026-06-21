
"use client"

import { useState, useRef } from "react";
import { doc, updateDoc } from "firebase/firestore";
import { db } from "@/lib/firebase";
import { useAuth } from "@/context/AuthContext";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useToast } from "@/hooks/use-toast";
import { User, Phone, Mail, BadgeCheck, Camera, Loader2, UploadCloud, ShieldAlert } from "lucide-react";
import Image from "next/image";

export default function ProfilePage() {
  const { profile } = useAuth();
  const [phone, setPhone] = useState(profile?.phone || "");
  const [imageUrl, setImageUrl] = useState(profile?.imageUrl || "");
  const [updating, setUpdating] = useState(false);
  const [uploading, setUploading] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const { toast } = useToast();

  const handleCloudinaryUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const cloudName = process.env.NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME;
    const uploadPreset = process.env.NEXT_PUBLIC_CLOUDINARY_UPLOAD_PRESET;

    if (!cloudName || !uploadPreset) {
      toast({
        title: "Configuration Missing",
        description: "Cloudinary settings are missing in environment variables.",
        variant: "destructive",
      });
      return;
    }

    setUploading(true);
    const formData = new FormData();
    formData.append("file", file);
    formData.append("upload_preset", uploadPreset);

    try {
      const response = await fetch(
        `https://api.cloudinary.com/v1_1/${cloudName}/image/upload`,
        {
          method: "POST",
          body: formData,
        }
      );
      const data = await response.json();
      if (data.secure_url) {
        setImageUrl(data.secure_url);
        toast({
          title: "Image Uploaded",
          description: "Don't forget to save changes to update your profile.",
        });
      }
    } catch (error) {
      toast({
        title: "Upload Failed",
        description: "Could not connect to Cloudinary.",
        variant: "destructive",
      });
    } finally {
      setUploading(false);
    }
  };

  const handleUpdate = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!profile) return;
    
    setUpdating(true);
    try {
      await updateDoc(doc(db, "users", profile.uid), {
        phone: phone.trim(),
        imageUrl: imageUrl.trim(),
      });
      toast({
        title: "Profile Synchronized",
        description: "Your organizational identity has been updated.",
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
    <div className="space-y-8 animate-in fade-in duration-500 max-w-4xl mx-auto">
      <div className="text-center space-y-2">
        <h2 className="text-4xl font-headline font-black text-primary uppercase tracking-tighter">
          Member Identity
        </h2>
        <p className="text-xs font-bold text-muted-foreground uppercase tracking-widest">Personal credentials and verification</p>
      </div>

      <div className="grid gap-8 lg:grid-cols-3">
        {/* Left Col: Avatar Upload */}
        <Card className="border-none shadow-2xl rounded-[40px] overflow-hidden bg-white h-fit">
          <div className="bg-primary p-8 flex flex-col items-center gap-6">
            <div className="relative group">
              <div className="w-40 h-40 rounded-[32px] bg-secondary flex items-center justify-center text-primary text-6xl font-black font-headline overflow-hidden relative shadow-2xl ring-8 ring-white/10">
                {imageUrl ? (
                  <Image src={imageUrl} alt="Profile" fill className="object-cover" />
                ) : (
                  profile.name.charAt(0)
                )}
                <button 
                  onClick={() => fileInputRef.current?.click()}
                  className="absolute inset-0 bg-black/60 flex flex-col items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-300"
                >
                  <Camera className="h-8 w-8 text-white mb-2" />
                  <span className="text-[10px] font-black text-white uppercase tracking-widest">Update Photo</span>
                </button>
              </div>
              {uploading && (
                <div className="absolute inset-0 bg-black/50 rounded-[32px] flex items-center justify-center">
                  <Loader2 className="h-8 w-8 animate-spin text-white" />
                </div>
              )}
            </div>
            
            <div className="text-center text-white">
              <h3 className="text-xl font-black uppercase tracking-tight">{profile.name}</h3>
              <p className="text-[10px] font-black text-white/60 uppercase tracking-[0.3em] mt-1">{profile.role}</p>
            </div>
            
            <input 
              type="file" 
              ref={fileInputRef} 
              className="hidden" 
              accept="image/*" 
              onChange={handleCloudinaryUpload}
            />
            
            <Button 
              onClick={() => fileInputRef.current?.click()} 
              variant="outline" 
              className="w-full rounded-2xl border-white/20 bg-white/10 text-white hover:bg-white hover:text-primary border-2 font-black uppercase tracking-widest text-[10px] h-12"
            >
              <UploadCloud className="mr-2 h-4 w-4" /> Change Portrait
            </Button>
          </div>
          
          <div className="p-8 space-y-4">
             <div className="p-4 bg-muted/30 rounded-2xl flex items-center gap-4">
                <Mail className="h-5 w-5 text-primary" />
                <div className="min-w-0">
                  <p className="text-[8px] font-black text-muted-foreground uppercase">Primary Email</p>
                  <p className="text-xs font-bold truncate">{profile.email}</p>
                </div>
             </div>
             {profile.role === 'admin' && (
               <div className="p-4 bg-secondary/10 rounded-2xl flex items-center gap-4 border border-secondary/20">
                  <ShieldAlert className="h-5 w-5 text-secondary" />
                  <div>
                    <p className="text-[8px] font-black text-secondary uppercase">Security Level</p>
                    <p className="text-xs font-black uppercase tracking-tight">Full System Access</p>
                  </div>
               </div>
             )}
          </div>
        </Card>

        {/* Right Col: Form */}
        <div className="lg:col-span-2 space-y-6">
          <Card className="border-none shadow-xl rounded-[40px] bg-white overflow-hidden">
            <CardHeader className="bg-muted/30 p-8 border-b">
              <CardTitle className="text-xl font-black uppercase tracking-tight">Contact Information</CardTitle>
              <CardDescription className="text-[10px] font-bold uppercase tracking-widest">Maintain up-to-date communication channels</CardDescription>
            </CardHeader>
            <CardContent className="p-8">
              <form onSubmit={handleUpdate} className="space-y-6">
                <div className="grid gap-6 md:grid-cols-2">
                  <div className="space-y-2">
                    <Label htmlFor="phone" className="text-[10px] font-black uppercase tracking-widest text-muted-foreground">Mobile Phone</Label>
                    <div className="relative">
                      <Phone className="absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-primary" />
                      <Input 
                        id="phone"
                        value={phone} 
                        onChange={(e) => setPhone(e.target.value)} 
                        placeholder="Enter mobile number" 
                        className="pl-12 h-12 rounded-xl bg-muted/30 border-none font-bold focus-visible:ring-primary"
                      />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="imageUrl" className="text-[10px] font-black uppercase tracking-widest text-muted-foreground">Public Portrait URL</Label>
                    <div className="relative">
                      <BadgeCheck className="absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-primary" />
                      <Input 
                        id="imageUrl"
                        value={imageUrl} 
                        onChange={(e) => setImageUrl(e.target.value)} 
                        placeholder="Auto-synced via upload" 
                        className="pl-12 h-12 rounded-xl bg-muted/30 border-none font-bold focus-visible:ring-primary"
                        readOnly
                      />
                    </div>
                  </div>
                </div>
                
                <div className="pt-4">
                  <Button type="submit" className="w-full font-black uppercase tracking-widest h-14 rounded-2xl shadow-2xl shadow-primary/20 hover:scale-[1.02] transition-transform active:scale-95" disabled={updating || uploading}>
                    {updating ? <Loader2 className="mr-2 h-5 w-5 animate-spin" /> : "Secure Profile Updates"}
                  </Button>
                </div>
              </form>
            </CardContent>
          </Card>

          <Card className="border-none shadow-xl rounded-[40px] bg-white">
            <CardHeader className="p-8">
              <CardTitle className="text-xl font-black uppercase tracking-tight">Audit Trail</CardTitle>
            </CardHeader>
            <CardContent className="p-8 pt-0 space-y-4">
              <div className="flex items-center justify-between p-5 rounded-2xl bg-muted/30 border border-muted/20">
                <span className="text-[10px] font-black uppercase tracking-widest text-muted-foreground">Joined Organization</span>
                <span className="text-sm font-black tracking-tight">{new Date(profile.createdAt).toLocaleDateString(undefined, { dateStyle: 'long' })}</span>
              </div>
              <div className="flex items-center justify-between p-5 rounded-2xl bg-primary/5 border border-primary/10">
                <span className="text-[10px] font-black uppercase tracking-widest text-primary">Membership Status</span>
                <span className="text-sm font-black tracking-tight uppercase text-primary">Verified {profile.role}</span>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
