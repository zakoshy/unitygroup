
"use client"

import { useState } from "react";
import Image from "next/image";
import { signInWithEmailAndPassword } from "firebase/auth";
import { auth } from "@/lib/firebase";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { useToast } from "@/hooks/use-toast";
import { Rocket, Eye, EyeOff, Loader2, ArrowLeft } from "lucide-react";

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const router = useRouter();
  const { toast } = useToast();

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      await signInWithEmailAndPassword(auth, email, password);
      router.push("/dashboard");
    } catch (error: any) {
      toast({
        title: "Login Failed",
        description: error.message,
        variant: "destructive",
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-4 bg-background font-body">
      <Card className="w-full max-w-md shadow-2xl border-none rounded-[32px] overflow-hidden">
        <CardHeader className="space-y-4 flex flex-col items-center pt-10">
          <Link href="/" className="relative w-20 h-20 bg-white p-2 rounded-2xl shadow-xl ring-8 ring-primary/5 hover:scale-105 transition-transform">
            <Image 
              src="/logo.png" 
              alt="Logo" 
              fill 
              className="object-contain"
            />
          </Link>
          <div className="text-center">
            <CardTitle className="text-3xl font-headline font-black text-primary tracking-tighter uppercase">Welcome Back</CardTitle>
            <CardDescription className="font-bold text-muted-foreground uppercase tracking-widest text-[10px] mt-1">Access your organizational dashboard</CardDescription>
          </div>
        </CardHeader>
        <CardContent className="pb-10">
          <form onSubmit={handleLogin} className="space-y-4">
            <div className="space-y-2">
              <Input
                type="email"
                placeholder="Email address"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                className="h-12 rounded-xl bg-muted/30 border-none font-medium px-5"
              />
            </div>
            <div className="space-y-2 relative">
              <Input
                type={showPassword ? "text" : "password"}
                placeholder="Password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                className="h-12 rounded-xl bg-muted/30 border-none font-medium px-5 pr-12"
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-4 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-primary transition-colors"
              >
                {showPassword ? <EyeOff className="h-5 w-5" /> : <Eye className="h-5 w-5" />}
              </button>
            </div>
            <Button type="submit" className="w-full h-12 text-sm font-black uppercase tracking-widest rounded-xl shadow-xl shadow-primary/20" disabled={loading}>
              {loading ? <Loader2 className="h-4 w-4 animate-spin mr-2" /> : null}
              {loading ? "Verifying..." : "Sign In"}
            </Button>
          </form>
          <div className="mt-8 text-center space-y-4">
            <div className="text-xs font-bold text-muted-foreground uppercase tracking-widest">
              New to the group?{" "}
              <Link href="/auth/signup" className="text-primary hover:underline transition-colors">
                Create Account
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
