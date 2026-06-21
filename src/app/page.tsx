"use client"

import Link from "next/link";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Users, Target, Rocket, Calendar, ArrowRight } from "lucide-react";
import { PlaceHolderImages } from "@/lib/placeholder-images";

export default function LandingPage() {
  const heroImage = PlaceHolderImages.find(img => img.id === 'hero');
  const missionImage = PlaceHolderImages.find(img => img.id === 'mission');

  return (
    <div className="flex flex-col min-h-screen">
      {/* Navigation */}
      <header className="px-4 lg:px-6 h-16 flex items-center border-b bg-white/80 backdrop-blur-sm sticky top-0 z-50">
        <Link className="flex items-center justify-center gap-2" href="/">
          <div className="bg-primary w-8 h-8 rounded-lg flex items-center justify-center">
            <Rocket className="h-5 w-5 text-white" />
          </div>
          <span className="font-headline font-bold text-xl text-primary">Unity Youth</span>
        </Link>
        <nav className="ml-auto flex gap-4 sm:gap-6 items-center">
          <Link className="text-sm font-medium hover:text-primary transition-colors hidden sm:block" href="#about">About</Link>
          <Link className="text-sm font-medium hover:text-primary transition-colors hidden sm:block" href="#events">Events</Link>
          <Link href="/auth/login">
            <Button variant="ghost" size="sm">Log In</Button>
          </Link>
          <Link href="/auth/signup">
            <Button size="sm">Join Us</Button>
          </Link>
        </nav>
      </header>

      <main className="flex-1">
        {/* Hero Section */}
        <section className="relative w-full py-12 md:py-24 lg:py-32 xl:py-48 bg-primary overflow-hidden">
          <div className="container px-4 md:px-6 relative z-10 mx-auto">
            <div className="flex flex-col items-center space-y-4 text-center">
              <div className="space-y-2">
                <h1 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl lg:text-6xl/none text-white font-headline">
                  Empowering the Next Generation of Leaders
                </h1>
                <p className="mx-auto max-w-[700px] text-primary-foreground/90 md:text-xl">
                  Unity Youth Group is dedicated to fostering growth, providing mentorship, and creating a supportive community for young visionaries.
                </p>
              </div>
              <div className="space-x-4">
                <Link href="/auth/signup">
                  <Button size="lg" variant="secondary" className="font-semibold shadow-lg">
                    Get Started <ArrowRight className="ml-2 h-4 w-4" />
                  </Button>
                </Link>
              </div>
            </div>
          </div>
          {/* Abstract circles */}
          <div className="absolute top-0 right-0 -translate-y-1/2 translate-x-1/2 w-[500px] h-[500px] bg-secondary/20 rounded-full blur-3xl"></div>
          <div className="absolute bottom-0 left-0 translate-y-1/2 -translate-x-1/2 w-[400px] h-[400px] bg-white/10 rounded-full blur-3xl"></div>
        </section>

        {/* Vision/Mission/Motto */}
        <section id="about" className="w-full py-12 md:py-24 lg:py-32 bg-background mx-auto container px-4 md:px-6">
          <div className="grid gap-12 lg:grid-cols-3">
            <Card className="border-none shadow-md bg-white hover:shadow-lg transition-shadow">
              <CardContent className="pt-6 text-center space-y-4">
                <div className="mx-auto w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center">
                  <Target className="h-6 w-6 text-primary" />
                </div>
                <h3 className="text-xl font-bold font-headline">Our Vision</h3>
                <p className="text-muted-foreground">To become a global beacon of empowerment, where every young person has the resources to thrive.</p>
              </CardContent>
            </Card>
            <Card className="border-none shadow-md bg-white hover:shadow-lg transition-shadow">
              <CardContent className="pt-6 text-center space-y-4">
                <div className="mx-auto w-12 h-12 rounded-full bg-secondary/10 flex items-center justify-center">
                  <Rocket className="h-6 w-6 text-secondary" />
                </div>
                <h3 className="text-xl font-bold font-headline">Our Mission</h3>
                <p className="text-muted-foreground">Providing mentorship, financial guidance, and a collaborative network to transform ideas into impact.</p>
              </CardContent>
            </Card>
            <Card className="border-none shadow-md bg-white hover:shadow-lg transition-shadow">
              <CardContent className="pt-6 text-center space-y-4">
                <div className="mx-auto w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center">
                  <Users className="h-6 w-6 text-primary" />
                </div>
                <h3 className="text-xl font-bold font-headline">Our Motto</h3>
                <p className="text-muted-foreground italic">"Empowerment through Unity, Progress through Purpose."</p>
              </CardContent>
            </Card>
          </div>
        </section>

        {/* Events Preview */}
        <section id="events" className="w-full py-12 md:py-24 lg:py-32 bg-muted/30">
          <div className="container px-4 md:px-6 mx-auto">
            <div className="flex flex-col items-center justify-center space-y-4 text-center mb-12">
              <h2 className="text-3xl font-bold font-headline text-primary sm:text-4xl">Upcoming Group Events</h2>
              <p className="max-w-[700px] text-muted-foreground md:text-lg">Don't miss out on our upcoming sessions and community projects.</p>
            </div>
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {[1, 2, 3].map((i) => (
                <Card key={i} className="overflow-hidden border-none shadow-md">
                   <div className="aspect-video relative">
                    <Image 
                      src={`https://picsum.photos/seed/event${i}/600/400`} 
                      alt="Event" 
                      fill 
                      className="object-cover"
                      data-ai-hint="youth event"
                    />
                  </div>
                  <CardContent className="p-6">
                    <div className="flex items-center text-sm text-primary font-semibold mb-2">
                      <Calendar className="mr-2 h-4 w-4" />
                      Nov {i + 15}, 2024 • 4:00 PM
                    </div>
                    <h3 className="text-xl font-bold font-headline mb-2">Youth Leadership Summit {i}</h3>
                    <p className="text-muted-foreground text-sm line-clamp-2">Join us for an inspiring session on modern leadership and community building.</p>
                    <Button variant="link" className="px-0 mt-4 text-primary font-bold">Learn More <ArrowRight className="ml-1 h-3 w-3" /></Button>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>
      </main>

      <footer className="w-full py-6 bg-primary text-white">
        <div className="container px-4 md:px-6 mx-auto flex flex-col md:flex-row justify-between items-center gap-4">
          <div className="flex items-center gap-2">
            <Rocket className="h-5 w-5" />
            <span className="font-headline font-bold">Unity Youth Group</span>
          </div>
          <p className="text-xs text-primary-foreground/70">© 2024 Unity Youth Group. All rights reserved.</p>
          <div className="flex gap-4">
            <Link className="text-xs hover:underline underline-offset-4" href="#">Terms</Link>
            <Link className="text-xs hover:underline underline-offset-4" href="#">Privacy</Link>
          </div>
        </div>
      </footer>
    </div>
  );
}