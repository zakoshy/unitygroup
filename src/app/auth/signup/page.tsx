
"use client"

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import * as z from "zod";
import { createUserWithEmailAndPassword, signOut } from "firebase/auth";
import { doc, setDoc } from "firebase/firestore";
import { useAuth, useFirestore } from "@/firebase";
import { Eye, EyeOff, Loader2, Sparkles, ArrowLeft, User, Mail, Phone, Lock } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { useToast } from "@/hooks/use-toast";

const ADMIN_EMAIL = "edwinoshome@gmail.com";

const signupSchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters."),
  email: z.string().email("Please enter a valid email address."),
  phone: z.string().min(10, "Please enter a valid phone number."),
  password: z.string().min(6, "Password must be at least 6 characters."),
});

type SignupValues = z.infer<typeof signupSchema>;

export default function SignupPage() {
  const [showPassword, setShowPassword] = useState(false);
  const router = useRouter();
  const { toast } = useToast();
  const auth = useAuth();
  const db = useFirestore();

  const form = useForm<SignupValues>({
    resolver: zodResolver(signupSchema),
    defaultValues: {
      name: "",
      email: "",
      phone: "",
      password: "",
    },
  });

  async function onSubmit(values: SignupValues) {
    try {
      // 1. Create Auth User
      // Firebase automatically signs the user in here
      const userCredential = await createUserWithEmailAndPassword(auth, values.email.trim(), values.password);
      const user = userCredential.user;

      // 2. Determine Role
      const role = values.email.trim().toLowerCase() === ADMIN_EMAIL.toLowerCase() ? "admin" : "member";

      const userData = {
        uid: user.uid,
        name: values.name.trim(),
        email: values.email.trim(),
        phone: values.phone.trim(),
        role: role,
        createdAt: Date.now(),
        imageUrl: "",
      };

      // 3. Save to Firestore (Wait for it to complete!)
      const userDocRef = doc(db, "users", user.uid);
      await setDoc(userDocRef, userData);

      // 4. Force Sign Out
      // This is crucial to prevent the AuthContext from trying to load a half-synced profile
      // before we redirect to the clean login state.
      await signOut(auth);

      toast({
        title: "Registration Successful",
        description: `Account created as ${role}. Please log in.`,
      });

      // 5. Immediate Redirect
      router.push("/auth/login");
    } catch (error: any) {
      console.error("Signup error:", error);
      toast({
        title: "Registration Failed",
        description: error.message || "Something went wrong. Please try again.",
        variant: "destructive",
      });
    }
  }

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
            <CardDescription className="font-bold text-muted-foreground uppercase tracking-widest text-[10px] mt-1">Empowerment through purpose</CardDescription>
          </div>
        </CardHeader>
        <CardContent className="pb-10">
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
              <FormField
                control={form.control}
                name="name"
                render={({ field }) => (
                  <FormItem>
                    <FormControl>
                      <div className="relative">
                        <User className="absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                        <Input placeholder="Full Name" {...field} className="h-12 rounded-xl bg-muted/30 border-none pl-12 font-medium" />
                      </div>
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="email"
                render={({ field }) => (
                  <FormItem>
                    <FormControl>
                      <div className="relative">
                        <Mail className="absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                        <Input placeholder="Email Address" {...field} className="h-12 rounded-xl bg-muted/30 border-none pl-12 font-medium" />
                      </div>
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="phone"
                render={({ field }) => (
                  <FormItem>
                    <FormControl>
                      <div className="relative">
                        <Phone className="absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                        <Input placeholder="Phone Number" {...field} className="h-12 rounded-xl bg-muted/30 border-none pl-12 font-medium" />
                      </div>
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="password"
                render={({ field }) => (
                  <FormItem>
                    <FormControl>
                      <div className="relative">
                        <Lock className="absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                        <Input 
                          type={showPassword ? "text" : "password"} 
                          placeholder="Password" 
                          {...field} 
                          className="h-12 rounded-xl bg-muted/30 border-none pl-12 pr-12 font-medium" 
                        />
                        <button
                          type="button"
                          onClick={() => setShowPassword(!showPassword)}
                          className="absolute right-4 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-primary transition-colors"
                        >
                          {showPassword ? <EyeOff className="h-5 w-5" /> : <Eye className="h-5 w-5" />}
                        </button>
                      </div>
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <Button type="submit" className="w-full h-12 text-sm font-black uppercase tracking-widest rounded-xl shadow-xl shadow-primary/20 transition-all active:scale-95" disabled={form.formState.isSubmitting}>
                {form.formState.isSubmitting ? <Loader2 className="h-4 w-4 animate-spin mr-2" /> : "Create Account"}
              </Button>
            </form>
          </Form>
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
