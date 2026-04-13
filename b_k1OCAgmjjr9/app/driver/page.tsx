"use client"

import { useState, useEffect } from "react"
import { Car, Clock, MapPin, Navigation, User, Star, DollarSign, Power, CheckCircle, XCircle, Calendar } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Switch } from "@/components/ui/switch"
import { Navbar } from "@/components/navbar"
import { StatusBadge } from "@/components/status-badge"
import { useToast } from "@/hooks/use-toast"
import { Toaster } from "@/components/ui/toaster"

type DriverStatus = "available" | "busy" | "offline"

interface RideRequest {
  id: string
  passenger: string
  pickup: string
  drop: string
  fare: number
  distance: string
}

interface AssignedRide {
  id: string
  passenger: {
    name: string
    phone: string
    rating: number
  }
  pickup: string
  drop: string
  fare: number
  status: "assigned" | "started" | "completed"
}

interface Shift {
  date: string
  startTime: string
  endTime: string
  hoursWorked: number
  ridesCompleted: number
  earnings: number
}

// Mock data
const mockIncomingRequests: RideRequest[] = [
  {
    id: "RR-001",
    passenger: "Sarah Johnson",
    pickup: "123 Main Street",
    drop: "456 Oak Avenue",
    fare: 18.50,
    distance: "5.2 km",
  },
  {
    id: "RR-002",
    passenger: "James Wilson",
    pickup: "789 Pine Road",
    drop: "321 Elm Street",
    fare: 24.00,
    distance: "7.8 km",
  },
]

const mockCurrentShift: Shift = {
  date: "Today",
  startTime: "08:00 AM",
  endTime: "Ongoing",
  hoursWorked: 6.5,
  ridesCompleted: 12,
  earnings: 285.50,
}

export default function DriverDashboard() {
  const [driverStatus, setDriverStatus] = useState<DriverStatus>("offline")
  const [incomingRequests, setIncomingRequests] = useState<RideRequest[]>([])
  const [assignedRide, setAssignedRide] = useState<AssignedRide | null>(null)
  const [currentShift, setCurrentShift] = useState<Shift>(mockCurrentShift)
  const { toast } = useToast()

  useEffect(() => {
    // Fetch assigned rides when online
    if (driverStatus === "available") {
      // Simulate incoming requests after going online
      const timer = setTimeout(() => {
        setIncomingRequests(mockIncomingRequests)
      }, 1500)
      return () => clearTimeout(timer)
    } else {
      setIncomingRequests([])
    }
  }, [driverStatus])

  const handleToggleStatus = async (checked: boolean) => {
    const newStatus: DriverStatus = checked ? "available" : "offline"
    setDriverStatus(newStatus)

    try {
      await fetch("/api/driver/status", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          driver_id: 1, // Mock driver ID
          status: newStatus,
        }),
      })
    } catch {
      // Continue with demo mode
    }

    toast({
      title: checked ? "You're Online!" : "You're Offline",
      description: checked 
        ? "You can now receive ride requests." 
        : "You won't receive new ride requests.",
    })
  }

  const handleAcceptRide = async (request: RideRequest) => {
    setDriverStatus("busy")
    setIncomingRequests([])
    setAssignedRide({
      id: request.id,
      passenger: {
        name: request.passenger,
        phone: "+1 (555) 987-6543",
        rating: 4.7,
      },
      pickup: request.pickup,
      drop: request.drop,
      fare: request.fare,
      status: "assigned",
    })

    toast({
      title: "Ride Accepted!",
      description: `Navigate to pickup: ${request.pickup}`,
    })
  }

  const handleRejectRide = (requestId: string) => {
    setIncomingRequests(prev => prev.filter(r => r.id !== requestId))
    toast({
      title: "Ride Declined",
      description: "The request has been passed to another driver.",
    })
  }

  const handleStartRide = () => {
    if (assignedRide) {
      setAssignedRide({ ...assignedRide, status: "started" })
      toast({
        title: "Ride Started",
        description: "Drive safely!",
      })
    }
  }

  const handleCompleteRide = () => {
    if (assignedRide) {
      setAssignedRide({ ...assignedRide, status: "completed" })
      setCurrentShift(prev => ({
        ...prev,
        ridesCompleted: prev.ridesCompleted + 1,
        earnings: prev.earnings + assignedRide.fare,
      }))
      toast({
        title: "Ride Completed!",
        description: `Earnings: $${assignedRide.fare.toFixed(2)}`,
      })

      // Reset after a short delay
      setTimeout(() => {
        setAssignedRide(null)
        setDriverStatus("available")
      }, 2000)
    }
  }

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <Toaster />
      
      <main className="container mx-auto px-4 py-8">
        <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h1 className="text-3xl font-bold text-foreground">Driver Dashboard</h1>
            <p className="mt-2 text-muted-foreground">Manage your rides and availability</p>
          </div>
          
          {/* Availability Toggle */}
          <Card className="w-full sm:w-auto">
            <CardContent className="flex items-center gap-4 p-4">
              <div className={`flex h-10 w-10 items-center justify-center rounded-full ${
                driverStatus === "available" ? "bg-emerald-100" : 
                driverStatus === "busy" ? "bg-amber-100" : "bg-muted"
              }`}>
                <Power className={`h-5 w-5 ${
                  driverStatus === "available" ? "text-emerald-600" : 
                  driverStatus === "busy" ? "text-amber-600" : "text-muted-foreground"
                }`} />
              </div>
              <div className="flex-1">
                <p className="text-sm font-medium text-foreground">
                  {driverStatus === "available" ? "Online" : 
                   driverStatus === "busy" ? "On a Ride" : "Offline"}
                </p>
                <p className="text-xs text-muted-foreground">
                  {driverStatus === "available" ? "Receiving requests" : 
                   driverStatus === "busy" ? "Currently busy" : "Not receiving requests"}
                </p>
              </div>
              <Switch
                checked={driverStatus !== "offline"}
                onCheckedChange={handleToggleStatus}
                disabled={driverStatus === "busy"}
              />
            </CardContent>
          </Card>
        </div>

        <div className="grid gap-8 lg:grid-cols-3">
          {/* Left Column - Current Shift & Stats */}
          <div className="space-y-6">
            {/* Current Shift */}
            <Card className="border-border bg-card shadow-lg">
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-lg">
                  <Calendar className="h-5 w-5 text-primary" />
                  Current Shift
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-muted-foreground">Date</span>
                    <span className="text-sm font-medium text-foreground">{currentShift.date}</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-muted-foreground">Started</span>
                    <span className="text-sm font-medium text-foreground">{currentShift.startTime}</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-muted-foreground">Hours</span>
                    <span className="text-sm font-medium text-foreground">{currentShift.hoursWorked}h</span>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Today's Stats */}
            <Card className="border-border bg-card shadow-lg">
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-lg">
                  <DollarSign className="h-5 w-5 text-secondary" />
                  Today&apos;s Stats
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-2 gap-4">
                  <div className="rounded-xl bg-primary/10 p-4 text-center">
                    <p className="text-2xl font-bold text-primary">{currentShift.ridesCompleted}</p>
                    <p className="text-xs text-muted-foreground">Rides</p>
                  </div>
                  <div className="rounded-xl bg-secondary/30 p-4 text-center">
                    <p className="text-2xl font-bold text-secondary-foreground">${currentShift.earnings.toFixed(0)}</p>
                    <p className="text-xs text-muted-foreground">Earnings</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Middle & Right Column - Ride Requests / Current Ride */}
          <div className="lg:col-span-2">
            {/* Current Assigned Ride */}
            {assignedRide && (
              <Card className="mb-6 border-primary/50 bg-card shadow-lg">
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <CardTitle className="flex items-center gap-2">
                      <Car className="h-5 w-5 text-primary" />
                      Current Ride
                    </CardTitle>
                    <StatusBadge status={assignedRide.status} />
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="space-y-6">
                    {/* Passenger Info */}
                    <div className="flex items-center gap-4 rounded-xl border border-border bg-muted/30 p-4">
                      <div className="flex h-12 w-12 items-center justify-center rounded-full bg-primary/10">
                        <User className="h-6 w-6 text-primary" />
                      </div>
                      <div className="flex-1">
                        <h4 className="font-semibold text-foreground">{assignedRide.passenger.name}</h4>
                        <div className="flex items-center gap-1 text-sm text-muted-foreground">
                          <Star className="h-4 w-4 fill-secondary text-secondary" />
                          <span>{assignedRide.passenger.rating}</span>
                        </div>
                      </div>
                      <div className="text-right">
                        <p className="text-lg font-bold text-foreground">${assignedRide.fare.toFixed(2)}</p>
                        <p className="text-xs text-muted-foreground">Estimated fare</p>
                      </div>
                    </div>

                    {/* Route */}
                    <div className="space-y-3">
                      <div className="flex items-start gap-3">
                        <MapPin className="mt-0.5 h-5 w-5 text-emerald-500" />
                        <div>
                          <p className="text-xs text-muted-foreground">Pickup</p>
                          <p className="text-sm font-medium text-foreground">{assignedRide.pickup}</p>
                        </div>
                      </div>
                      <div className="ml-2.5 h-6 border-l-2 border-dashed border-muted" />
                      <div className="flex items-start gap-3">
                        <Navigation className="mt-0.5 h-5 w-5 text-red-500" />
                        <div>
                          <p className="text-xs text-muted-foreground">Drop-off</p>
                          <p className="text-sm font-medium text-foreground">{assignedRide.drop}</p>
                        </div>
                      </div>
                    </div>

                    {/* Actions */}
                    {assignedRide.status === "assigned" && (
                      <Button onClick={handleStartRide} className="w-full bg-primary text-primary-foreground hover:bg-primary/90">
                        <CheckCircle className="mr-2 h-4 w-4" />
                        Arrived - Start Ride
                      </Button>
                    )}
                    {assignedRide.status === "started" && (
                      <Button onClick={handleCompleteRide} className="w-full bg-emerald-600 text-white hover:bg-emerald-700">
                        <CheckCircle className="mr-2 h-4 w-4" />
                        Complete Ride
                      </Button>
                    )}
                    {assignedRide.status === "completed" && (
                      <div className="rounded-xl bg-emerald-50 p-4 text-center">
                        <CheckCircle className="mx-auto h-8 w-8 text-emerald-600" />
                        <p className="mt-2 font-medium text-emerald-700">Ride Completed!</p>
                      </div>
                    )}
                  </div>
                </CardContent>
              </Card>
            )}

            {/* Incoming Ride Requests */}
            <Card className="border-border bg-card shadow-lg">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Clock className="h-5 w-5 text-primary" />
                  Incoming Requests
                </CardTitle>
                <CardDescription>
                  {driverStatus === "offline" 
                    ? "Go online to receive ride requests"
                    : driverStatus === "busy"
                    ? "Complete current ride to receive new requests"
                    : `${incomingRequests.length} pending requests`}
                </CardDescription>
              </CardHeader>
              <CardContent>
                {driverStatus === "offline" ? (
                  <div className="flex flex-col items-center justify-center py-12 text-center">
                    <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-muted">
                      <Power className="h-8 w-8 text-muted-foreground" />
                    </div>
                    <p className="text-muted-foreground">You&apos;re currently offline</p>
                    <p className="mt-1 text-sm text-muted-foreground">
                      Toggle the switch above to start receiving requests
                    </p>
                  </div>
                ) : driverStatus === "busy" && !assignedRide ? (
                  <div className="flex flex-col items-center justify-center py-12 text-center">
                    <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-amber-100">
                      <Car className="h-8 w-8 text-amber-600" />
                    </div>
                    <p className="text-muted-foreground">You&apos;re on a ride</p>
                  </div>
                ) : incomingRequests.length === 0 ? (
                  <div className="flex flex-col items-center justify-center py-12 text-center">
                    <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-muted">
                      <Clock className="h-8 w-8 text-muted-foreground" />
                    </div>
                    <p className="text-muted-foreground">No incoming requests</p>
                    <p className="mt-1 text-sm text-muted-foreground">
                      New ride requests will appear here
                    </p>
                  </div>
                ) : (
                  <div className="space-y-4">
                    {incomingRequests.map((request) => (
                      <div
                        key={request.id}
                        className="rounded-xl border border-border bg-muted/20 p-4 transition-all hover:border-primary/50 hover:shadow-md"
                      >
                        <div className="mb-4 flex items-start justify-between">
                          <div className="flex items-center gap-3">
                            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary/10">
                              <User className="h-5 w-5 text-primary" />
                            </div>
                            <div>
                              <h4 className="font-medium text-foreground">{request.passenger}</h4>
                              <p className="text-sm text-muted-foreground">{request.distance}</p>
                            </div>
                          </div>
                          <div className="text-right">
                            <p className="text-lg font-bold text-foreground">${request.fare.toFixed(2)}</p>
                          </div>
                        </div>

                        <div className="mb-4 space-y-2 text-sm">
                          <div className="flex items-center gap-2">
                            <MapPin className="h-4 w-4 text-emerald-500" />
                            <span className="text-muted-foreground">{request.pickup}</span>
                          </div>
                          <div className="flex items-center gap-2">
                            <Navigation className="h-4 w-4 text-red-500" />
                            <span className="text-muted-foreground">{request.drop}</span>
                          </div>
                        </div>

                        <div className="flex gap-2">
                          <Button
                            onClick={() => handleAcceptRide(request)}
                            className="flex-1 bg-primary text-primary-foreground hover:bg-primary/90"
                          >
                            <CheckCircle className="mr-2 h-4 w-4" />
                            Accept
                          </Button>
                          <Button
                            onClick={() => handleRejectRide(request.id)}
                            variant="outline"
                            className="flex-1"
                          >
                            <XCircle className="mr-2 h-4 w-4" />
                            Decline
                          </Button>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </CardContent>
            </Card>
          </div>
        </div>
      </main>
    </div>
  )
}
