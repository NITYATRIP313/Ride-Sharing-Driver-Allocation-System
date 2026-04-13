"use client"

import { useSearchParams } from "next/navigation"
import { Suspense, useState, useEffect } from "react"
import { Car, MapPin, Navigation, User, Star, Phone, MessageSquare, Clock, CheckCircle2 } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Navbar } from "@/components/navbar"
import { StatusBadge } from "@/components/status-badge"

type RideStage = "requested" | "assigned" | "started" | "completed"

interface RideDetails {
  id: string
  status: RideStage
  pickup: string
  drop: string
  driver: {
    name: string
    phone: string
    rating: number
    vehicle: string
    licensePlate: string
    photo?: string
  }
  fare: number
  distance: string
  estimatedTime: string
  createdAt: string
}

const stages: { key: RideStage; label: string }[] = [
  { key: "requested", label: "Requested" },
  { key: "assigned", label: "Driver Assigned" },
  { key: "started", label: "Ride Started" },
  { key: "completed", label: "Completed" },
]

function TrackingContent() {
  const searchParams = useSearchParams()
  const rideId = searchParams.get("id") || "RR-001"
  
  const [ride, setRide] = useState<RideDetails>({
    id: rideId,
    status: "assigned",
    pickup: "123 Main Street, Downtown",
    drop: "456 Oak Avenue, Uptown",
    driver: {
      name: "Michael Chen",
      phone: "+1 (555) 123-4567",
      rating: 4.9,
      vehicle: "Toyota Camry - White",
      licensePlate: "ABC 1234",
    },
    fare: 24.50,
    distance: "8.2 km",
    estimatedTime: "15 mins",
    createdAt: "10:30 AM",
  })

  useEffect(() => {
    // Simulate ride progress
    const progressTimer = setTimeout(() => {
      if (ride.status === "assigned") {
        setRide(prev => ({ ...prev, status: "started" }))
      }
    }, 5000)

    return () => clearTimeout(progressTimer)
  }, [ride.status])

  const getStageIndex = (status: RideStage) => {
    return stages.findIndex(s => s.key === status)
  }

  const currentStageIndex = getStageIndex(ride.status)

  return (
    <main className="container mx-auto px-4 py-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-foreground">Track Your Ride</h1>
        <p className="mt-2 text-muted-foreground">Ride ID: {ride.id}</p>
      </div>

      <div className="grid gap-8 lg:grid-cols-3">
        {/* Map Placeholder */}
        <div className="lg:col-span-2">
          <Card className="overflow-hidden border-border bg-card shadow-lg">
            <CardContent className="p-0">
              <div className="relative aspect-video bg-muted">
                {/* Map placeholder with visual design */}
                <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-secondary/5">
                  {/* Grid lines */}
                  <div className="absolute inset-0 opacity-20">
                    {Array.from({ length: 10 }).map((_, i) => (
                      <div key={`h-${i}`} className="absolute h-px w-full bg-muted-foreground/30" style={{ top: `${(i + 1) * 10}%` }} />
                    ))}
                    {Array.from({ length: 10 }).map((_, i) => (
                      <div key={`v-${i}`} className="absolute h-full w-px bg-muted-foreground/30" style={{ left: `${(i + 1) * 10}%` }} />
                    ))}
                  </div>
                  
                  {/* Pickup marker */}
                  <div className="absolute left-[20%] top-[30%] flex flex-col items-center">
                    <div className="flex h-10 w-10 items-center justify-center rounded-full bg-emerald-500 text-white shadow-lg">
                      <MapPin className="h-5 w-5" />
                    </div>
                    <div className="mt-2 rounded-lg bg-card px-2 py-1 text-xs font-medium shadow">Pickup</div>
                  </div>

                  {/* Route line */}
                  <svg className="absolute inset-0 h-full w-full">
                    <path
                      d="M 20% 30% Q 40% 50% 75% 65%"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="3"
                      strokeDasharray="8 4"
                      className="text-primary"
                    />
                  </svg>

                  {/* Driver/Car marker */}
                  <div className="absolute left-[45%] top-[48%] flex flex-col items-center animate-pulse">
                    <div className="flex h-12 w-12 items-center justify-center rounded-full bg-secondary text-secondary-foreground shadow-lg">
                      <Car className="h-6 w-6" />
                    </div>
                  </div>

                  {/* Drop marker */}
                  <div className="absolute left-[75%] top-[65%] flex flex-col items-center">
                    <div className="flex h-10 w-10 items-center justify-center rounded-full bg-red-500 text-white shadow-lg">
                      <Navigation className="h-5 w-5" />
                    </div>
                    <div className="mt-2 rounded-lg bg-card px-2 py-1 text-xs font-medium shadow">Drop-off</div>
                  </div>
                </div>

                {/* Map overlay info */}
                <div className="absolute bottom-4 left-4 right-4">
                  <div className="flex items-center justify-between rounded-xl bg-card/95 p-4 shadow-lg backdrop-blur-sm">
                    <div>
                      <p className="text-sm text-muted-foreground">Estimated arrival</p>
                      <p className="text-xl font-bold text-foreground">{ride.estimatedTime}</p>
                    </div>
                    <div className="text-right">
                      <p className="text-sm text-muted-foreground">Distance</p>
                      <p className="text-xl font-bold text-foreground">{ride.distance}</p>
                    </div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Ride Details */}
        <div className="space-y-6">
          {/* Status Progress */}
          <Card className="border-border bg-card shadow-lg">
            <CardHeader>
              <CardTitle className="flex items-center justify-between text-lg">
                <span>Ride Status</span>
                <StatusBadge status={ride.status} />
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {stages.map((stage, index) => {
                  const isCompleted = index < currentStageIndex
                  const isCurrent = index === currentStageIndex
                  const isPending = index > currentStageIndex

                  return (
                    <div key={stage.key} className="flex items-center gap-3">
                      <div className={`flex h-8 w-8 items-center justify-center rounded-full transition-colors ${
                        isCompleted ? "bg-emerald-500 text-white" :
                        isCurrent ? "bg-primary text-primary-foreground" :
                        "bg-muted text-muted-foreground"
                      }`}>
                        {isCompleted ? (
                          <CheckCircle2 className="h-4 w-4" />
                        ) : (
                          <span className="text-sm font-medium">{index + 1}</span>
                        )}
                      </div>
                      <span className={`text-sm font-medium ${
                        isCompleted || isCurrent ? "text-foreground" : "text-muted-foreground"
                      }`}>
                        {stage.label}
                      </span>
                      {isCurrent && (
                        <span className="ml-auto text-xs text-primary">In Progress</span>
                      )}
                    </div>
                  )
                })}
              </div>
            </CardContent>
          </Card>

          {/* Driver Info */}
          <Card className="border-border bg-card shadow-lg">
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-lg">
                <User className="h-5 w-5 text-primary" />
                Your Driver
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex items-center gap-4">
                <div className="flex h-16 w-16 items-center justify-center rounded-full bg-primary/10">
                  <User className="h-8 w-8 text-primary" />
                </div>
                <div className="flex-1">
                  <h4 className="font-semibold text-foreground">{ride.driver.name}</h4>
                  <div className="mt-1 flex items-center gap-1 text-sm text-muted-foreground">
                    <Star className="h-4 w-4 fill-secondary text-secondary" />
                    <span>{ride.driver.rating}</span>
                  </div>
                  <p className="mt-1 text-sm text-muted-foreground">{ride.driver.vehicle}</p>
                  <p className="text-sm font-medium text-foreground">{ride.driver.licensePlate}</p>
                </div>
              </div>

              <div className="mt-4 flex gap-2">
                <Button variant="outline" size="sm" className="flex-1">
                  <Phone className="mr-2 h-4 w-4" />
                  Call
                </Button>
                <Button variant="outline" size="sm" className="flex-1">
                  <MessageSquare className="mr-2 h-4 w-4" />
                  Message
                </Button>
              </div>
            </CardContent>
          </Card>

          {/* Route Info */}
          <Card className="border-border bg-card shadow-lg">
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-lg">
                <Navigation className="h-5 w-5 text-primary" />
                Route Details
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="flex items-start gap-3">
                  <MapPin className="mt-0.5 h-5 w-5 text-emerald-500" />
                  <div>
                    <p className="text-xs text-muted-foreground">Pickup</p>
                    <p className="text-sm font-medium text-foreground">{ride.pickup}</p>
                  </div>
                </div>
                <div className="ml-2.5 h-6 border-l-2 border-dashed border-muted" />
                <div className="flex items-start gap-3">
                  <Navigation className="mt-0.5 h-5 w-5 text-red-500" />
                  <div>
                    <p className="text-xs text-muted-foreground">Drop-off</p>
                    <p className="text-sm font-medium text-foreground">{ride.drop}</p>
                  </div>
                </div>
              </div>

              <div className="mt-6 flex items-center justify-between rounded-xl bg-muted/50 p-4">
                <div className="flex items-center gap-2">
                  <Clock className="h-4 w-4 text-muted-foreground" />
                  <span className="text-sm text-muted-foreground">Booked at</span>
                </div>
                <span className="text-sm font-medium text-foreground">{ride.createdAt}</span>
              </div>

              <div className="mt-4 flex items-center justify-between rounded-xl bg-primary/10 p-4">
                <span className="text-sm font-medium text-foreground">Estimated Fare</span>
                <span className="text-xl font-bold text-primary">${ride.fare.toFixed(2)}</span>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </main>
  )
}

export default function RideTrackingPage() {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <Suspense fallback={
        <div className="container mx-auto px-4 py-8">
          <div className="flex items-center justify-center py-20">
            <div className="animate-pulse text-muted-foreground">Loading ride details...</div>
          </div>
        </div>
      }>
        <TrackingContent />
      </Suspense>
    </div>
  )
}
