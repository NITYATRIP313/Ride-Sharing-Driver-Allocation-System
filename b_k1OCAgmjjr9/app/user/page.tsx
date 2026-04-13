"use client"

import { useState } from "react"
import { MapPin, Navigation, Car, Clock, User, Star, Phone, MessageSquare } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Navbar } from "@/components/navbar"
import { StatusBadge } from "@/components/status-badge"
import { TaxiLoader } from "@/components/taxi-loader"
import { useToast } from "@/hooks/use-toast"
import { Toaster } from "@/components/ui/toaster"
import Link from "next/link"

type RideStatus = "idle" | "searching" | "assigned" | "ongoing" | "completed"

interface RideRequest {
  id: string
  pickupLocation: string
  dropLocation: string
  status: RideStatus
  driver?: {
    name: string
    phone: string
    rating: number
    vehicle: string
    licensePlate: string
  }
  estimatedFare?: number
  estimatedTime?: string
}

export default function UserDashboard() {
  const [pickupLocation, setPickupLocation] = useState("")
  const [dropLocation, setDropLocation] = useState("")
  const [isLoading, setIsLoading] = useState(false)
  const [currentRide, setCurrentRide] = useState<RideRequest | null>(null)
  const { toast } = useToast()

  const handleRequestRide = async () => {
    if (!pickupLocation.trim() || !dropLocation.trim()) {
      toast({
        title: "Missing Information",
        description: "Please enter both pickup and drop locations.",
        variant: "destructive",
      })
      return
    }

    setIsLoading(true)
    setCurrentRide({
      id: `RR-${Date.now()}`,
      pickupLocation,
      dropLocation,
      status: "searching",
    })

    try {
      // Call API to create ride request
      const response = await fetch("/api/ride-request", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          pickup_location: pickupLocation,
          drop_location: dropLocation,
          user_id: 1, // Mock user ID
        }),
      })

      const data = await response.json()

      // Simulate driver assignment after a delay
      setTimeout(() => {
        setCurrentRide({
          id: data.request_id || `RR-${Date.now()}`,
          pickupLocation,
          dropLocation,
          status: "assigned",
          driver: {
            name: "Michael Chen",
            phone: "+1 (555) 123-4567",
            rating: 4.9,
            vehicle: "Toyota Camry - White",
            licensePlate: "ABC 1234",
          },
          estimatedFare: 24.50,
          estimatedTime: "8 mins",
        })
        setIsLoading(false)
        toast({
          title: "Driver Found!",
          description: "Your driver is on the way.",
        })
      }, 3000)
    } catch {
      // If API fails, still show demo
      setTimeout(() => {
        setCurrentRide({
          id: `RR-${Date.now()}`,
          pickupLocation,
          dropLocation,
          status: "assigned",
          driver: {
            name: "Michael Chen",
            phone: "+1 (555) 123-4567",
            rating: 4.9,
            vehicle: "Toyota Camry - White",
            licensePlate: "ABC 1234",
          },
          estimatedFare: 24.50,
          estimatedTime: "8 mins",
        })
        setIsLoading(false)
        toast({
          title: "Driver Found!",
          description: "Your driver is on the way.",
        })
      }, 3000)
    }
  }

  const handleCancelRide = () => {
    setCurrentRide(null)
    setIsLoading(false)
    setPickupLocation("")
    setDropLocation("")
    toast({
      title: "Ride Cancelled",
      description: "Your ride request has been cancelled.",
    })
  }

  const handleStartRide = () => {
    if (currentRide) {
      setCurrentRide({ ...currentRide, status: "ongoing" })
    }
  }

  const handleCompleteRide = () => {
    if (currentRide) {
      setCurrentRide({ ...currentRide, status: "completed" })
      toast({
        title: "Ride Completed!",
        description: "Thank you for riding with RideFlow.",
      })
    }
  }

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <Toaster />
      
      <main className="container mx-auto px-4 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-foreground">Book Your Ride</h1>
          <p className="mt-2 text-muted-foreground">Enter your pickup and destination to get started</p>
        </div>

        <div className="grid gap-8 lg:grid-cols-2">
          {/* Booking Form */}
          <Card className="border-border bg-card shadow-lg">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Car className="h-5 w-5 text-primary" />
                Request a Ride
              </CardTitle>
              <CardDescription>Fill in your journey details below</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-6">
                <div className="space-y-2">
                  <Label htmlFor="pickup" className="flex items-center gap-2 text-sm font-medium">
                    <MapPin className="h-4 w-4 text-emerald-500" />
                    Pickup Location
                  </Label>
                  <Input
                    id="pickup"
                    placeholder="Enter pickup address"
                    value={pickupLocation}
                    onChange={(e) => setPickupLocation(e.target.value)}
                    disabled={isLoading || (currentRide && currentRide.status !== "idle")}
                    className="h-12"
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="drop" className="flex items-center gap-2 text-sm font-medium">
                    <Navigation className="h-4 w-4 text-red-500" />
                    Drop Location
                  </Label>
                  <Input
                    id="drop"
                    placeholder="Enter destination address"
                    value={dropLocation}
                    onChange={(e) => setDropLocation(e.target.value)}
                    disabled={isLoading || (currentRide && currentRide.status !== "idle")}
                    className="h-12"
                  />
                </div>

                {!currentRide || currentRide.status === "idle" ? (
                  <Button
                    onClick={handleRequestRide}
                    disabled={isLoading}
                    className="h-12 w-full bg-primary text-primary-foreground hover:bg-primary/90"
                    size="lg"
                  >
                    {isLoading ? "Requesting..." : "Request Ride"}
                  </Button>
                ) : (
                  <Button
                    onClick={handleCancelRide}
                    variant="destructive"
                    className="h-12 w-full"
                    size="lg"
                  >
                    Cancel Ride
                  </Button>
                )}
              </div>
            </CardContent>
          </Card>

          {/* Ride Status */}
          <Card className="border-border bg-card shadow-lg">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Clock className="h-5 w-5 text-primary" />
                Ride Status
              </CardTitle>
              <CardDescription>Track your current ride request</CardDescription>
            </CardHeader>
            <CardContent>
              {!currentRide && !isLoading ? (
                <div className="flex flex-col items-center justify-center py-12 text-center">
                  <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-muted">
                    <Car className="h-8 w-8 text-muted-foreground" />
                  </div>
                  <p className="text-muted-foreground">No active ride request</p>
                  <p className="mt-1 text-sm text-muted-foreground">
                    Enter your locations and request a ride to get started
                  </p>
                </div>
              ) : currentRide?.status === "searching" || isLoading ? (
                <TaxiLoader message="Finding you a driver..." />
              ) : currentRide?.status === "assigned" ? (
                <div className="space-y-6">
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-medium text-muted-foreground">Status</span>
                    <StatusBadge status="assigned" />
                  </div>

                  {currentRide.driver && (
                    <div className="rounded-xl border border-border bg-muted/30 p-4">
                      <div className="flex items-start gap-4">
                        <div className="flex h-14 w-14 items-center justify-center rounded-full bg-primary/10">
                          <User className="h-7 w-7 text-primary" />
                        </div>
                        <div className="flex-1">
                          <h4 className="font-semibold text-foreground">{currentRide.driver.name}</h4>
                          <div className="mt-1 flex items-center gap-1 text-sm text-muted-foreground">
                            <Star className="h-4 w-4 fill-secondary text-secondary" />
                            <span>{currentRide.driver.rating}</span>
                          </div>
                          <p className="mt-2 text-sm text-muted-foreground">{currentRide.driver.vehicle}</p>
                          <p className="text-sm font-medium text-foreground">{currentRide.driver.licensePlate}</p>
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
                    </div>
                  )}

                  <div className="grid grid-cols-2 gap-4">
                    <div className="rounded-lg bg-muted/30 p-3 text-center">
                      <p className="text-xs text-muted-foreground">Est. Fare</p>
                      <p className="text-lg font-semibold text-foreground">${currentRide.estimatedFare?.toFixed(2)}</p>
                    </div>
                    <div className="rounded-lg bg-muted/30 p-3 text-center">
                      <p className="text-xs text-muted-foreground">ETA</p>
                      <p className="text-lg font-semibold text-foreground">{currentRide.estimatedTime}</p>
                    </div>
                  </div>

                  <div className="flex gap-2">
                    <Button onClick={handleStartRide} className="flex-1 bg-primary text-primary-foreground hover:bg-primary/90">
                      Start Ride
                    </Button>
                    <Button asChild variant="outline" className="flex-1">
                      <Link href={`/tracking?id=${currentRide.id}`}>
                        Track Ride
                      </Link>
                    </Button>
                  </div>
                </div>
              ) : currentRide?.status === "ongoing" ? (
                <div className="space-y-6">
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-medium text-muted-foreground">Status</span>
                    <StatusBadge status="ongoing" />
                  </div>

                  <div className="space-y-3">
                    <div className="flex items-start gap-3">
                      <MapPin className="mt-0.5 h-5 w-5 text-emerald-500" />
                      <div>
                        <p className="text-xs text-muted-foreground">From</p>
                        <p className="text-sm font-medium text-foreground">{currentRide.pickupLocation}</p>
                      </div>
                    </div>
                    <div className="flex items-start gap-3">
                      <Navigation className="mt-0.5 h-5 w-5 text-red-500" />
                      <div>
                        <p className="text-xs text-muted-foreground">To</p>
                        <p className="text-sm font-medium text-foreground">{currentRide.dropLocation}</p>
                      </div>
                    </div>
                  </div>

                  <Button onClick={handleCompleteRide} className="w-full bg-emerald-600 text-white hover:bg-emerald-700">
                    Complete Ride
                  </Button>
                </div>
              ) : currentRide?.status === "completed" ? (
                <div className="flex flex-col items-center justify-center py-8 text-center">
                  <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-emerald-100">
                    <Car className="h-8 w-8 text-emerald-600" />
                  </div>
                  <h3 className="text-lg font-semibold text-foreground">Ride Completed!</h3>
                  <p className="mt-1 text-sm text-muted-foreground">Thank you for riding with RideFlow</p>
                  <div className="mt-4">
                    <Button asChild variant="outline">
                      <Link href="/history">View Ride History</Link>
                    </Button>
                  </div>
                </div>
              ) : null}
            </CardContent>
          </Card>
        </div>
      </main>
    </div>
  )
}
