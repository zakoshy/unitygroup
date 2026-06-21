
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
import { User, Phone, Mail, BadgeCheck, Camera, Loader2, UploadCloud } from "lucide-react";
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
        description: "Cloudinary cloud name or upload preset is not set in .env",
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
          description: "Click 'Save Changes' to update your profile permanently.",
        });
      }
    } catch (error) {
      toast({
        title: "Upload Failed",
        description: "Could not upload image to Cloudinary.",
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
    <div className="space-y-8 max-w-2xl mx-auto md:mx-0">
      <div className="space-y-1">
        <h2 className="text-3xl font-headline font-bold text-primary flex items-center gap-3">
          <User className="h-8 w-8" /> My Profile
        </h2>
        <p className="text-muted-foreground">Manage your personal information and contact settings.</p>
      </div>

      <Card className="border-none shadow-md overflow-hidden">
        <div className="h-32 bg-primary relative">
          <div className="absolute -bottom-12 left-8 p-1 bg-white rounded-2xl shadow-lg ring-4 ring-white">
            <div className="w-24 h-24 rounded-xl bg-secondary flex items-center justify-center text-primary text-4xl font-bold font-headline overflow-hidden relative group">
              {imageUrl ? (
                <Image src={imageUrl} alt="Profile" fill className="object-cover" />
              ) : (
                profile.name.charAt(0)
              )}
              <button 
                onClick={() => fileInputRef.current?.click()}
                className="absolute inset-0 bg-black/40 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity"
              >
                {uploading ? <Loader2 className="h-6 w-6 animate-spin text-white" /> : <UploadCloud className="h-6 w-6 text-white" />}
              </button>
            </div>
            <input 
              type="file" 
              ref={fileInputRef} 
              className="hidden" 
              accept="image/*" 
              onChange={handleCloudinaryUpload}
            />
          </div>
        </div>
        <CardHeader className="pt-16 pb-4 px-8">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
            <CardTitle className="text-2xl font-headline">{profile.name}</CardTitle>
            <div className="flex w-fit items-center gap-1.5 px-3 py-1 bg-primary/10 text-primary text-xs font-bold rounded-full border border-primary/20 uppercase tracking-wider">
              <BadgeCheck className="h-3.5 w-3.5" /> {profile.role}
            </div>
          </div>
          <CardDescription className="text-muted-foreground flex items-center gap-2">
            <Mail className="h-3.5 w-3.5" /> {profile.email}
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-6 px-8 pb-8">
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
                    className="pl-10 h-11"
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
                    placeholder="Auto-filled via upload" 
                    className="pl-10 h-11"
                    readOnly
                  />
                </div>
              </div>
            </div>
            <Button type="submit" className="w-full font-bold h-11 shadow-lg shadow-primary/20" disabled={updating || uploading}>
              {updating ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : "Save Changes"}
            </Button>
          </form>
        </CardContent>
      </Card>

      <Card className="border-none shadow-md">
        <CardHeader>
          <CardTitle className="text-lg font-headline">Account Details</CardTitle>
          <CardDescription>Authentication data and role management.</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex items-center justify-between p-4 rounded-xl bg-muted/30">
            <span className="text-sm font-medium text-muted-foreground">Organizational Role</span>
            <span className="text-sm font-bold capitalize text-primary">{profile.role}</span>
          </div>
          <div className="flex items-center justify-between p-4 rounded-xl bg-muted/30">
            <span className="text-sm font-medium text-muted-foreground">Registration Date</span>
            <span className="text-sm font-bold">{new Date(profile.createdAt).toLocaleDateString()}</span>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
