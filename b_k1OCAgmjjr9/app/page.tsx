import Link from "next/link"
import { Car, Clock, DollarSign, Shield, Users, Zap, MapPin, Star, ArrowRight } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Navbar } from "@/components/navbar"

const features = [
  {
    icon: Zap,
    title: "Fast Booking",
    description: "Book your ride in seconds with our streamlined booking process. No waiting, no hassle.",
  },
  {
    icon: Users,
    title: "Reliable Drivers",
    description: "All our drivers are verified and rated. Your safety is our top priority.",
  },
  {
    icon: DollarSign,
    title: "Transparent Pricing",
    description: "Know your fare upfront. No hidden charges, no surge surprises.",
  },
  {
    icon: Clock,
    title: "24/7 Availability",
    description: "Need a ride at 3 AM? We&apos;ve got you covered, anytime, anywhere.",
  },
  {
    icon: Shield,
    title: "Safe & Secure",
    description: "Real-time tracking and emergency support for peace of mind.",
  },
  {
    icon: MapPin,
    title: "Wide Coverage",
    description: "Operating across the city with extensive coverage areas.",
  },
]

const stats = [
  { value: "10M+", label: "Rides Completed" },
  { value: "50K+", label: "Active Drivers" },
  { value: "4.9", label: "Average Rating" },
  { value: "100+", label: "Cities" },
]

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      
      {/* Hero Section */}
      <section className="relative overflow-hidden">
        {/* Background decoration */}
        <div className="absolute inset-0 -z-10">
          <div className="absolute right-0 top-0 h-[500px] w-[500px] rounded-full bg-secondary/30 blur-3xl" />
          <div className="absolute bottom-0 left-0 h-[400px] w-[400px] rounded-full bg-primary/10 blur-3xl" />
        </div>
        
        <div className="container mx-auto px-4 py-20 lg:py-32">
          <div className="mx-auto max-w-4xl text-center">
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-border bg-card px-4 py-1.5 text-sm text-muted-foreground shadow-sm">
              <Star className="h-4 w-4 text-secondary" />
              <span>Trusted by millions of riders</span>
            </div>
            
            <h1 className="mb-6 text-4xl font-bold tracking-tight text-foreground sm:text-5xl lg:text-6xl text-balance">
              Book a Ride{" "}
              <span className="bg-gradient-to-r from-primary to-primary/70 bg-clip-text text-transparent">
                Instantly
              </span>
            </h1>
            
            <p className="mb-10 text-lg text-muted-foreground sm:text-xl text-pretty">
              Experience seamless transportation with RideFlow. Fast booking, reliable drivers, 
              and transparent pricing - all at your fingertips.
            </p>
            
            <div className="flex flex-col items-center justify-center gap-4 sm:flex-row">
              <Button asChild size="lg" className="h-12 px-8 text-base bg-primary text-primary-foreground hover:bg-primary/90 shadow-lg shadow-primary/25">
                <Link href="/user">
                  <Car className="mr-2 h-5 w-5" />
                  Book a Ride
                </Link>
              </Button>
              <Button asChild variant="outline" size="lg" className="h-12 px-8 text-base border-secondary bg-secondary/10 text-secondary-foreground hover:bg-secondary/20">
                <Link href="/driver">
                  Become a Driver
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </section>
      
      {/* Stats Section */}
      <section className="border-y border-border bg-card">
        <div className="container mx-auto px-4 py-12">
          <div className="grid grid-cols-2 gap-8 md:grid-cols-4">
            {stats.map((stat) => (
              <div key={stat.label} className="text-center">
                <div className="text-3xl font-bold text-primary sm:text-4xl">{stat.value}</div>
                <div className="mt-1 text-sm text-muted-foreground">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>
      
      {/* Features Section */}
      <section className="py-20 lg:py-28">
        <div className="container mx-auto px-4">
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="mb-4 text-3xl font-bold text-foreground sm:text-4xl text-balance">
              Why Choose RideFlow?
            </h2>
            <p className="text-lg text-muted-foreground text-pretty">
              We&apos;re committed to making every ride safe, affordable, and convenient.
            </p>
          </div>
          
          <div className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {features.map((feature) => (
              <Card 
                key={feature.title} 
                className="group relative overflow-hidden border-border bg-card transition-all duration-300 hover:shadow-lg hover:shadow-primary/5 hover:-translate-y-1"
              >
                <CardContent className="p-6">
                  <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10 text-primary transition-colors group-hover:bg-primary group-hover:text-primary-foreground">
                    <feature.icon className="h-6 w-6" />
                  </div>
                  <h3 className="mb-2 text-lg font-semibold text-foreground">{feature.title}</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">{feature.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>
      
      {/* CTA Section */}
      <section className="border-t border-border bg-card">
        <div className="container mx-auto px-4 py-20">
          <div className="relative overflow-hidden rounded-3xl bg-primary p-8 sm:p-12 lg:p-16">
            <div className="absolute inset-0 -z-10">
              <div className="absolute right-0 top-0 h-64 w-64 rounded-full bg-white/10 blur-3xl" />
              <div className="absolute bottom-0 left-0 h-64 w-64 rounded-full bg-secondary/20 blur-3xl" />
            </div>
            
            <div className="mx-auto max-w-2xl text-center">
              <h2 className="mb-4 text-3xl font-bold text-primary-foreground sm:text-4xl text-balance">
                Ready to Get Moving?
              </h2>
              <p className="mb-8 text-lg text-primary-foreground/80 text-pretty">
                Join millions of riders who trust RideFlow for their daily commute. 
                Download the app or book directly from our website.
              </p>
              <div className="flex flex-col items-center justify-center gap-4 sm:flex-row">
                <Button asChild size="lg" className="h-12 px-8 bg-white text-primary hover:bg-white/90 shadow-lg">
                  <Link href="/user">
                    Book Now
                  </Link>
                </Button>
                <Button asChild variant="outline" size="lg" className="h-12 px-8 border-white/30 bg-white/10 text-primary-foreground hover:bg-white/20">
                  <Link href="/driver">
                    Join as Driver
                  </Link>
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>
      
      {/* Footer */}
      <footer className="border-t border-border bg-background">
        <div className="container mx-auto px-4 py-12">
          <div className="flex flex-col items-center justify-between gap-6 md:flex-row">
            <div className="flex items-center gap-2">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary">
                <Car className="h-5 w-5 text-primary-foreground" />
              </div>
              <span className="text-xl font-bold text-foreground">RideFlow</span>
            </div>
            <p className="text-sm text-muted-foreground">
              © 2026 RideFlow. All rights reserved.
            </p>
          </div>
        </div>
      </footer>
    </div>
  )
}
