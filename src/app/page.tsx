
"use client"

import { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Users, Target, Rocket, Calendar, ArrowRight, ShieldCheck, Heart, Sparkles } from "lucide-react";
import { PlaceHolderImages } from "@/lib/placeholder-images";

export default function LandingPage() {
  const [currentYear, setCurrentYear] = useState<number | null>(null);

  useEffect(() => {
    setCurrentYear(new Date().getFullYear());
  }, []);

  const displayYear = currentYear || 2025;
  const heroImage = PlaceHolderImages.find(img => img.id === 'hero');

  return (
    <div className="flex flex-col min-h-screen">
      {/* Navigation */}
      <header className="px-4 lg:px-6 h-16 flex items-center border-b bg-white/80 backdrop-blur-sm sticky top-0 z-50">
        <div className="container mx-auto flex items-center w-full">
          <Link className="flex items-center justify-center gap-2" href="/">
            <div className="bg-primary w-8 h-8 rounded-lg flex items-center justify-center">
              <Rocket className="h-5 w-5 text-white" />
            </div>
            <span className="font-headline font-bold text-xl text-primary">Unity Youth</span>
          </Link>
          <nav className="ml-auto flex gap-4 sm:gap-6 items-center">
            <Link className="text-sm font-medium hover:text-primary transition-colors hidden sm:block" href="#about">About</Link>
            <Link className="text-sm font-medium hover:text-primary transition-colors hidden sm:block" href="#vision">Vision</Link>
            <Link className="text-sm font-medium hover:text-primary transition-colors hidden sm:block" href="#events">Events</Link>
            <Link href="/auth/signup">
              <Button size="sm" className="font-bold">Join Us</Button>
            </Link>
          </nav>
        </div>
      </header>

      <main className="flex-1">
        {/* Hero Section */}
        <section className="relative w-full py-24 md:py-36 lg:py-56 flex items-center justify-center overflow-hidden">
          <div className="absolute inset-0 z-0">
            {heroImage && (
              <Image 
                src={heroImage.imageUrl} 
                alt="Youth Group Background" 
                fill 
                className="object-cover brightness-[0.4]"
                priority
                data-ai-hint="youth group"
              />
            )}
            <div className="absolute inset-0 bg-gradient-to-t from-background/90 via-background/20 to-transparent"></div>
          </div>

          <div className="container px-4 md:px-6 relative z-10 mx-auto">
            <div className="flex flex-col items-center space-y-8 text-center">
              <div className="space-y-4 max-w-4xl">
                <h1 className="text-4xl font-extrabold tracking-tighter sm:text-5xl md:text-6xl lg:text-7xl text-white font-headline leading-tight">
                  Empowering the Next Generation of Leaders
                </h1>
                <p className="mx-auto max-w-[800px] text-white/95 text-lg md:text-2xl font-medium">
                  Unity Youth Group is a professional platform dedicated to fostering growth, providing mentorship, and creating a supportive community for young visionaries.
                </p>
              </div>
              <div className="flex flex-col sm:flex-row gap-4">
                <Link href="/auth/signup">
                  <Button size="lg" className="font-bold text-lg px-10 py-8 shadow-2xl hover:scale-105 transition-transform bg-primary">
                    Join Our Mission <ArrowRight className="ml-2 h-5 w-5" />
                  </Button>
                </Link>
                <Link href="#about">
                  <Button size="lg" variant="outline" className="font-bold text-lg px-10 py-8 text-white border-white border-2 hover:bg-white/20 backdrop-blur-md transition-all shadow-lg bg-transparent">
                    Learn More
                  </Button>
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* About Section */}
        <section id="about" className="w-full py-24 bg-white">
          <div className="container mx-auto px-4 md:px-6">
            <div className="grid gap-12 lg:grid-cols-2 items-center">
              <div className="space-y-6">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 text-primary text-xs font-bold uppercase tracking-widest">
                  <Sparkles className="h-3 w-3" /> Discover Unity
                </div>
                <h2 className="text-3xl font-bold font-headline text-primary sm:text-5xl">Who We Are</h2>
                <p className="text-muted-foreground text-lg leading-relaxed">
                  Founded on the principles of integrity and collaboration, Unity Youth Group is more than just an organization—it's a movement. We believe that by uniting the diverse talents of young people, we can tackle the challenges of tomorrow today.
                </p>
                <p className="text-muted-foreground text-lg leading-relaxed">
                  Our community provides a safe space for experimentation, leadership development, and networking. From financial literacy to community service, we equip our members with the tools they need to succeed in a rapidly changing world.
                </p>
                <div className="grid grid-cols-2 gap-6 pt-4">
                  <div className="flex flex-col">
                    <span className="text-3xl font-bold text-primary">500+</span>
                    <span className="text-sm font-medium text-muted-foreground">Active Members</span>
                  </div>
                  <div className="flex flex-col">
                    <span className="text-3xl font-bold text-secondary">50+</span>
                    <span className="text-sm font-medium text-muted-foreground">Annual Events</span>
                  </div>
                </div>
              </div>
              <div className="relative aspect-square rounded-3xl overflow-hidden shadow-2xl">
                <Image 
                  src="https://picsum.photos/seed/youth-about/800/800" 
                  alt="Our community" 
                  fill 
                  className="object-cover"
                  data-ai-hint="youth collaboration"
                />
              </div>
            </div>
          </div>
        </section>

        {/* Vision/Mission/Motto */}
        <section id="vision" className="w-full py-20 bg-muted/20">
          <div className="container mx-auto px-4 md:px-6">
            <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
              <Card className="border-none shadow-xl bg-white hover:shadow-2xl transition-all border-t-4 border-t-primary">
                <CardContent className="pt-10 text-center space-y-4 pb-10 h-full flex flex-col items-center justify-center">
                  <div className="mx-auto w-16 h-16 rounded-2xl bg-primary/10 flex items-center justify-center mb-2">
                    <Target className="h-8 w-8 text-primary" />
                  </div>
                  <h3 className="text-2xl font-bold font-headline">Our Vision</h3>
                  <p className="text-muted-foreground leading-relaxed">To become a global beacon of empowerment, where every young person has the resources to thrive and lead.</p>
                </CardContent>
              </Card>
              <Card className="border-none shadow-xl bg-white hover:shadow-2xl transition-all border-t-4 border-t-secondary">
                <CardContent className="pt-10 text-center space-y-4 pb-10 h-full flex flex-col items-center justify-center">
                  <div className="mx-auto w-16 h-16 rounded-2xl bg-secondary/10 flex items-center justify-center mb-2">
                    <Rocket className="h-8 w-8 text-secondary" />
                  </div>
                  <h3 className="text-2xl font-bold font-headline">Our Mission</h3>
                  <p className="text-muted-foreground leading-relaxed">Providing mentorship, financial guidance, and a collaborative network to transform ideas into tangible impact.</p>
                </CardContent>
              </Card>
              <Card className="border-none shadow-xl bg-white hover:shadow-2xl transition-all border-t-4 border-t-primary">
                <CardContent className="pt-10 text-center space-y-4 pb-10 h-full flex flex-col items-center justify-center">
                  <div className="mx-auto w-16 h-16 rounded-2xl bg-primary/10 flex items-center justify-center mb-2">
                    <Heart className="h-8 w-8 text-primary" />
                  </div>
                  <h3 className="text-2xl font-bold font-headline">Our Motto</h3>
                  <p className="text-muted-foreground italic font-medium">"Empowerment through Unity, Progress through Purpose."</p>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>

        {/* Events Preview */}
        <section id="events" className="w-full py-20 bg-white">
          <div className="container px-4 md:px-6 mx-auto">
            <div className="flex flex-col items-center justify-center space-y-4 text-center mb-16">
              <h2 className="text-3xl font-bold font-headline text-primary sm:text-5xl">Upcoming Sessions</h2>
              <p className="max-w-[700px] text-muted-foreground md:text-xl font-medium">Don't miss our latest community-driven events.</p>
              <div className="w-20 h-1.5 bg-secondary rounded-full"></div>
            </div>
            <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
              {[1, 2, 3].map((i) => (
                <Card key={i} className="overflow-hidden border-none shadow-lg hover:shadow-2xl transition-all group">
                   <div className="aspect-video relative overflow-hidden">
                    <Image 
                      src={`https://picsum.photos/seed/event${i}/600/400`} 
                      alt="Event" 
                      fill 
                      className="object-cover group-hover:scale-110 transition-transform duration-500"
                      data-ai-hint="youth gathering"
                    />
                    <div className="absolute top-4 left-4">
                       <div className="bg-white/90 backdrop-blur px-3 py-1 rounded-full text-xs font-bold text-primary shadow-sm">
                        Upcoming
                       </div>
                    </div>
                  </div>
                  <CardContent className="p-8">
                    <div className="flex items-center text-sm text-primary font-bold mb-3 uppercase tracking-wider">
                      <Calendar className="mr-2 h-4 w-4" />
                      Nov {i + 15}, {displayYear}
                    </div>
                    <h3 className="text-2xl font-bold font-headline mb-3 group-hover:text-primary transition-colors">Youth Summit #{i}</h3>
                    <p className="text-muted-foreground text-sm leading-relaxed line-clamp-2">Join us for an inspiring session on modern leadership and community building strategies.</p>
                    <Button variant="link" className="px-0 mt-6 text-primary font-bold text-base group-hover:gap-3 transition-all">
                      Read Details <ArrowRight className="ml-1 h-4 w-4" />
                    </Button>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>
      </main>

      <footer className="w-full py-16 bg-primary text-white border-t border-white/5">
        <div className="container px-4 md:px-6 mx-auto flex flex-col items-center text-center gap-10">
          <div className="flex flex-col items-center gap-4">
            <div className="bg-white p-2.5 rounded-2xl shadow-xl">
              <Rocket className="h-10 w-10 text-primary" />
            </div>
            <h2 className="font-headline font-bold text-3xl tracking-tight">Unity Youth Group</h2>
          </div>
          
          <nav className="flex flex-wrap justify-center gap-8 md:gap-12">
            <Link className="text-sm font-semibold hover:text-secondary transition-colors uppercase tracking-widest" href="#about">About Us</Link>
            <Link className="text-sm font-semibold hover:text-secondary transition-colors uppercase tracking-widest" href="#vision">Vision</Link>
            <Link className="text-sm font-semibold hover:text-secondary transition-colors uppercase tracking-widest" href="#events">Events</Link>
            <Link className="text-sm font-semibold hover:text-secondary transition-colors uppercase tracking-widest" href="#">Contact</Link>
          </nav>

          <div className="w-full max-w-2xl h-px bg-white/10" />

          <div className="space-y-3">
            <p className="text-sm text-primary-foreground/80 font-medium">
              © {displayYear} Unity Youth Group. Empowerment through Purpose.
            </p>
            <p className="text-xs text-primary-foreground/50 italic font-light tracking-wide">
              Fostering the visionaries and leaders of tomorrow.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
