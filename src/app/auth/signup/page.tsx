
"use client"

import { useState } from "react";
import Image from "next/image";
import { createUserWithEmailAndPassword, signOut } from "firebase/auth";
import { doc, setDoc } from "firebase/firestore";
import { auth, db } from "@/lib/firebase";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { useToast } from "@/hooks/use-toast";
import { Eye, EyeOff, Loader2, Sparkles, ArrowLeft } from "lucide-react";

const ADMIN_EMAIL = "edwinoshome@gmail.com";

export default function SignupPage() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [phone, setPhone] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const router = useRouter();
  const { toast } = useToast();

  const handleSignup = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    
    try {
      // 1. Perform Auth Signup
      const userCredential = await createUserWithEmailAndPassword(auth, email.trim(), password);
      const user = userCredential.user;

      // 2. Determine Role based on specific admin email
      const role = email.trim().toLowerCase() === ADMIN_EMAIL.toLowerCase() ? "admin" : "member";

      const userData = {
        uid: user.uid,
        name: name.trim(),
        email: email.trim(),
        phone: phone.trim(),
        role: role,
        createdAt: Date.now(),
        imageUrl: "",
      };

      // 3. Create Firestore Document IMMEDIATELY
      // We use a specific path to ensure it's stored correctly
      await setDoc(doc(db, "users", user.uid), userData);

      // 4. Force Sign Out to clear session before login redirect
      // This ensures the user has to login with their new credentials
      await signOut(auth);

      toast({
        title: "Account Created Successfully",
        description: `Registered as ${role}. Please log in to continue.`,
      });

      // 5. Redirect instantly to Login
      router.push("/auth/login");
    } catch (error: any) {
      console.error("Signup error details:", error);
      toast({
        title: "Registration Failed",
        description: error.message || "An error occurred during account creation. Please try again.",
        variant: "destructive",
      });
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-4 bg-background font-body">
      <Card className="w-full max-w-md shadow-2xl border-none rounded-[32px] overflow-hidden bg-white">
        <CardHeader className="space-y-4 flex flex-col items-center pt-10">
          <Link href="/" className="relative w-20 h-20 bg-white p-2 rounded-2xl shadow-xl ring-8 ring-primary/5 group hover:scale-105 transition-transform">
            <Image 
              src="/logo.png" 
              alt="Logo" 
              fill 
              className="object-contain group-hover:scale-110 transition-transform"
              priority
            />
            <div className="absolute -top-2 -right-2 bg-secondary rounded-full p-1.5 shadow-lg">
              <Sparkles className="h-3 w-3 text-primary" />
            </div>
          </Link>
          <div className="text-center">
            <CardTitle className="text-3xl font-headline font-black text-primary tracking-tighter uppercase">Join Unity</CardTitle>
            <CardDescription className="font-bold text-muted-foreground uppercase tracking-widest text-[10px] mt-1">Embark on your leadership journey</CardDescription>
          </div>
        </CardHeader>
        <CardContent className="pb-10">
          <form onSubmit={handleSignup} className="space-y-4">
             <div className="space-y-2">
              <Input
                placeholder="Full Name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
                className="h-12 rounded-xl bg-muted/30 border-none font-medium px-5 focus-visible:ring-primary"
              />
            </div>
            <div className="space-y-2">
              <Input
                type="email"
                placeholder="Email address"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                className="h-12 rounded-xl bg-muted/30 border-none font-medium px-5 focus-visible:ring-primary"
              />
            </div>
             <div className="space-y-2">
              <Input
                placeholder="Phone Number"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                required
                className="h-12 rounded-xl bg-muted/30 border-none font-medium px-5 focus-visible:ring-primary"
              />
            </div>
            <div className="space-y-2 relative">
              <Input
                type={showPassword ? "text" : "password"}
                placeholder="Create Password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                className="h-12 rounded-xl bg-muted/30 border-none font-medium px-5 pr-12 focus-visible:ring-primary"
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-4 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-primary transition-colors"
              >
                {showPassword ? <EyeOff className="h-5 w-5" /> : <Eye className="h-5 w-5" />}
              </button>
            </div>
            <Button type="submit" className="w-full h-12 text-sm font-black uppercase tracking-widest rounded-xl shadow-xl shadow-primary/20 transition-all active:scale-95" disabled={loading}>
              {loading ? <Loader2 className="h-4 w-4 animate-spin mr-2" /> : null}
              {loading ? "Creating Account..." : "Register Now"}
            </Button>
          </form>
          <div className="mt-8 text-center space-y-4">
            <div className="text-xs font-bold text-muted-foreground uppercase tracking-widest">
              Already a member?{" "}
              <Link href="/auth/login" className="text-primary hover:underline transition-colors">
                Log In
              </Link>
            </div>
            <Link href="/" className="inline-flex items-center gap-2 text-[10px] font-black text-muted-foreground/50 hover:text-primary uppercase tracking-[0.2em] transition-colors group">
              <ArrowLeft className="h-3 w-3 group-hover:-translate-x-1 transition-transform" /> Return to Site
            </Link>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
