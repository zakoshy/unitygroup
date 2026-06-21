
"use client"

import { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Users, Target, Rocket, Calendar, ArrowRight, ShieldCheck, Heart, Sparkles } from "lucide-react";

export default function LandingPage() {
  const [currentYear, setCurrentYear] = useState<number | null>(null);

  useEffect(() => {
    setCurrentYear(new Date().getFullYear());
  }, []);

  const displayYear = currentYear || 2025;

  return (
    <div className="flex flex-col min-h-screen font-body">
      {/* Navigation */}
      <header className="px-4 lg:px-6 h-20 flex items-center border-b bg-white/95 backdrop-blur-sm sticky top-0 z-50">
        <div className="container mx-auto flex items-center w-full">
          <Link className="flex items-center justify-center gap-3 group" href="/">
            <div className="relative w-12 h-12 rounded-xl overflow-hidden border-2 border-primary/10 shadow-sm bg-white p-1">
              <Image 
                src="/logo.png" 
                alt="Unity Youth Logo" 
                fill 
                className="object-contain"
                priority
              />
            </div>
            <div className="flex flex-col">
              <span className="font-headline font-extrabold text-xl text-primary leading-none uppercase tracking-tight">Unity Youth</span>
              <span className="text-[10px] font-bold text-muted-foreground tracking-[0.2em] uppercase">Group Portal</span>
            </div>
          </Link>
          <nav className="ml-auto flex gap-6 items-center">
            <Link className="text-sm font-semibold hover:text-primary transition-colors hidden md:block" href="#about">About</Link>
            <Link className="text-sm font-semibold hover:text-primary transition-colors hidden md:block" href="#vision">Vision</Link>
            <Link className="text-sm font-semibold hover:text-primary transition-colors hidden md:block" href="#events">Events</Link>
            <Link href="/auth/signup">
              <Button size="lg" className="font-bold px-8 rounded-full shadow-lg hover:shadow-primary/25 transition-all">Join Us Today</Button>
            </Link>
          </nav>
        </div>
      </header>

      <main className="flex-1">
        {/* Hero Section */}
        <section className="relative w-full py-32 md:py-48 lg:py-64 flex items-center justify-center overflow-hidden">
          <div className="absolute inset-0 z-0">
            <Image 
              src="/hero.png" 
              alt="Unity Youth Background" 
              fill 
              className="object-cover brightness-[0.45] scale-105"
              priority
            />
            <div className="absolute inset-0 bg-gradient-to-b from-primary/30 via-transparent to-background"></div>
          </div>

          <div className="container px-4 md:px-6 relative z-10 mx-auto">
            <div className="flex flex-col items-center space-y-8 text-center">
              <div className="space-y-4 max-w-4xl">
                <div className="inline-block px-4 py-1.5 rounded-full bg-white/10 backdrop-blur-md border border-white/20 text-white text-xs font-bold uppercase tracking-widest mb-4">
                  Tomorrow's Leaders Today
                </div>
                <h1 className="text-5xl font-extrabold tracking-tighter sm:text-6xl md:text-7xl lg:text-8xl text-white font-headline leading-[0.9] drop-shadow-2xl">
                  Empowering Youth <br/><span className="text-secondary">Building Future</span>
                </h1>
                <p className="mx-auto max-w-[800px] text-white/90 text-lg md:text-2xl font-medium leading-relaxed">
                  Join a professional community dedicated to mentorship, financial guidance, and collaborative growth.
                </p>
              </div>
              <div className="flex flex-col sm:flex-row gap-4 pt-4">
                <Link href="/auth/signup">
                  <Button size="lg" className="font-bold text-lg px-12 py-8 rounded-full shadow-2xl hover:scale-105 transition-all bg-primary">
                    Get Started <ArrowRight className="ml-2 h-5 w-5" />
                  </Button>
                </Link>
                <Link href="#about">
                  <Button size="lg" variant="outline" className="font-bold text-lg px-12 py-8 rounded-full text-white border-white border-2 bg-white/10 backdrop-blur-md hover:bg-white/20 transition-all shadow-xl">
                    Learn More
                  </Button>
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* About Section */}
        <section id="about" className="w-full py-32 bg-white">
          <div className="container mx-auto px-4 md:px-6">
            <div className="grid gap-16 lg:grid-cols-2 items-center">
              <div className="space-y-8">
                <div className="space-y-4">
                  <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-primary/10 text-primary text-xs font-bold uppercase tracking-[0.2em]">
                    <Sparkles className="h-4 w-4" /> Our Identity
                  </div>
                  <h2 className="text-4xl font-extrabold font-headline text-primary sm:text-5xl tracking-tight">Who We Are</h2>
                </div>
                <div className="space-y-6 text-muted-foreground text-lg leading-relaxed font-medium">
                  <p>
                    Unity Youth Group is a professional collective of ambitious young individuals committed to excellence. Founded on the pillars of integrity and collective action, we serve as a catalyst for personal and professional transformation.
                  </p>
                  <p>
                    We provide a structured environment where members can access financial literacy workshops, leadership coaching, and community service opportunities. Our goal is to bridge the gap between potential and achievement.
                  </p>
                </div>
                <div className="grid grid-cols-2 gap-8 pt-8">
                  <div className="flex flex-col border-l-4 border-primary pl-4">
                    <span className="text-4xl font-extrabold text-primary font-headline">500+</span>
                    <span className="text-sm font-bold text-muted-foreground uppercase tracking-widest mt-1">Global Members</span>
                  </div>
                  <div className="flex flex-col border-l-4 border-secondary pl-4">
                    <span className="text-4xl font-extrabold text-secondary font-headline">50+</span>
                    <span className="text-sm font-bold text-muted-foreground uppercase tracking-widest mt-1">Workshops Yearly</span>
                  </div>
                </div>
              </div>
              <div className="relative group">
                <div className="absolute -inset-4 bg-primary/5 rounded-[40px] transform rotate-3 transition-transform group-hover:rotate-0 duration-500"></div>
                <div className="relative aspect-square rounded-[32px] overflow-hidden shadow-2xl border-8 border-white">
                  <Image 
                    src="https://images.unsplash.com/photo-1517486808906-6ca8b3f04846?q=80&w=1000&auto=format&fit=crop" 
                    alt="Our community" 
                    fill 
                    className="object-cover transition-transform duration-700 group-hover:scale-110"
                    data-ai-hint="youth meeting"
                  />
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Vision/Mission/Motto */}
        <section id="vision" className="w-full py-32 bg-slate-50">
          <div className="container mx-auto px-4 md:px-6">
            <div className="grid gap-8 md:grid-cols-3">
              <Card className="border-none shadow-xl bg-white hover:-translate-y-2 transition-all duration-300 rounded-3xl overflow-hidden group">
                <div className="h-2 bg-primary w-full" />
                <CardContent className="pt-12 text-center space-y-6 pb-12 px-8">
                  <div className="mx-auto w-20 h-20 rounded-3xl bg-primary/10 flex items-center justify-center text-primary transition-transform group-hover:scale-110 duration-500">
                    <Target className="h-10 w-10" />
                  </div>
                  <h3 className="text-2xl font-bold font-headline uppercase tracking-tighter">Our Vision</h3>
                  <p className="text-muted-foreground leading-relaxed font-medium">To be the primary engine of youth-led innovation and leadership development across the globe.</p>
                </CardContent>
              </Card>

              <Card className="border-none shadow-xl bg-white hover:-translate-y-2 transition-all duration-300 rounded-3xl overflow-hidden group">
                <div className="h-2 bg-secondary w-full" />
                <CardContent className="pt-12 text-center space-y-6 pb-12 px-8">
                  <div className="mx-auto w-20 h-20 rounded-3xl bg-secondary/10 flex items-center justify-center text-secondary transition-transform group-hover:scale-110 duration-500">
                    <Rocket className="h-10 w-10" />
                  </div>
                  <h3 className="text-2xl font-bold font-headline uppercase tracking-tighter">Our Mission</h3>
                  <p className="text-muted-foreground leading-relaxed font-medium">Empowering the youth through mentorship, sustainable networking, and actionable financial wisdom.</p>
                </CardContent>
              </Card>

              <Card className="border-none shadow-xl bg-white hover:-translate-y-2 transition-all duration-300 rounded-3xl overflow-hidden group">
                <div className="h-2 bg-primary w-full" />
                <CardContent className="pt-12 text-center space-y-6 pb-12 px-8">
                  <div className="mx-auto w-20 h-20 rounded-3xl bg-primary/10 flex items-center justify-center text-primary transition-transform group-hover:scale-110 duration-500">
                    <Heart className="h-10 w-10" />
                  </div>
                  <h3 className="text-2xl font-bold font-headline uppercase tracking-tighter">Our Motto</h3>
                  <p className="text-muted-foreground italic font-semibold text-lg leading-relaxed">"Empowerment through Unity, Progress through Purpose."</p>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>

        {/* Events Preview */}
        <section id="events" className="w-full py-32 bg-white">
          <div className="container px-4 md:px-6 mx-auto">
            <div className="flex flex-col items-center justify-center space-y-6 text-center mb-20">
              <div className="inline-block px-4 py-1.5 rounded-full bg-secondary/10 text-secondary text-xs font-bold uppercase tracking-[0.2em]">Live Calendar</div>
              <h2 className="text-4xl font-extrabold font-headline text-primary sm:text-6xl tracking-tight">Upcoming Sessions</h2>
              <div className="w-24 h-2 bg-secondary rounded-full"></div>
            </div>
            <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-3">
              {[1, 2, 3].map((i) => (
                <Card key={i} className="overflow-hidden border-none shadow-2xl hover:shadow-primary/10 transition-all group rounded-[32px]">
                   <div className="aspect-[4/3] relative overflow-hidden">
                    <Image 
                      src={`https://picsum.photos/seed/event${i}/800/600`} 
                      alt="Event" 
                      fill 
                      className="object-cover group-hover:scale-110 transition-transform duration-700"
                      data-ai-hint="youth gathering"
                    />
                    <div className="absolute top-6 right-6">
                       <div className="bg-white/95 backdrop-blur px-4 py-1.5 rounded-full text-[10px] font-black text-primary shadow-xl uppercase tracking-widest">
                        Nov {i + 15}
                       </div>
                    </div>
                  </div>
                  <CardContent className="p-8">
                    <div className="flex items-center text-xs text-primary font-black mb-4 uppercase tracking-[0.2em]">
                      <Calendar className="mr-2 h-4 w-4" />
                      Session {i} • {displayYear}
                    </div>
                    <h3 className="text-2xl font-extrabold font-headline mb-4 group-hover:text-primary transition-colors tracking-tight">Strategic Leadership Summit</h3>
                    <p className="text-muted-foreground text-sm leading-relaxed font-medium">Explore the intersection of ethics and modern leadership with industry veterans.</p>
                    <Button variant="link" className="px-0 mt-8 text-primary font-black text-sm uppercase tracking-widest group-hover:gap-4 transition-all">
                      RSVP Now <ArrowRight className="ml-2 h-4 w-4" />
                    </Button>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>
      </main>

      <footer className="w-full py-20 bg-primary text-white border-t border-white/5">
        <div className="container px-4 md:px-6 mx-auto flex flex-col items-center text-center gap-12">
          <div className="flex flex-col items-center gap-6">
            <div className="relative w-20 h-20 bg-white p-2 rounded-[24px] shadow-2xl ring-8 ring-white/10">
              <Image 
                src="/logo.png" 
                alt="Unity Youth Logo" 
                fill 
                className="object-contain"
              />
            </div>
            <div className="space-y-2">
              <h2 className="font-headline font-black text-3xl tracking-tighter uppercase">Unity Youth Group</h2>
              <p className="text-primary-foreground/60 text-xs font-bold uppercase tracking-[0.4em]">Leadership • Service • Excellence</p>
            </div>
          </div>
          
          <nav className="flex flex-wrap justify-center gap-10">
            <Link className="text-xs font-black hover:text-secondary transition-colors uppercase tracking-[0.2em]" href="#about">About</Link>
            <Link className="text-xs font-black hover:text-secondary transition-colors uppercase tracking-[0.2em]" href="#vision">Vision</Link>
            <Link className="text-xs font-black hover:text-secondary transition-colors uppercase tracking-[0.2em]" href="#events">Events</Link>
            <Link className="text-xs font-black hover:text-secondary transition-colors uppercase tracking-[0.2em]" href="/auth/signup">Join</Link>
          </nav>

          <div className="w-full max-w-4xl h-px bg-white/10" />

          <div className="space-y-4">
            <p className="text-xs text-white/50 font-bold uppercase tracking-[0.1em]">
              © {displayYear} Unity Youth Group. Empowerment through Purpose.
            </p>
            <div className="flex justify-center gap-4 text-[10px] text-white/30 font-medium uppercase tracking-widest">
              <span>Privacy Policy</span>
              <span className="opacity-50">•</span>
              <span>Terms of Service</span>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
