"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Baby, AlertTriangle, Activity } from "lucide-react"
import { AudioVisualPanel } from "../components/audio-visual-panel"
import { MovementPanel } from "../components/movement-panel"
import { VitalsPanel } from "../components/vitals-panel"
import { GeofencingPanel } from "../components/geofencing-panel"
import { EntertainmentPanel } from "../components/entertainment-panel"
import { DeviceStatusPanel } from "../components/device-status-panel"
import { HistoryPanel } from "../components/history-panel"
import { AlertsOverview } from "../components/alerts-overview"
import { LiveFeedPanel } from "../components/live-feed-panel"

export default function CareBotDashboard() {
  const [isConnected, setIsConnected] = useState(false)
  const [lastUpdate, setLastUpdate] = useState<Date | null>(null)
  const [activeAlerts, setActiveAlerts] = useState(0)

  useEffect(() => {
    // Simulate real-time connection
    const interval = setInterval(() => {
      setIsConnected(true)
      setLastUpdate(new Date())
      // Randomly trigger alerts
      if (Math.random() < 0.1) {
        setActiveAlerts((prev) => prev + 1)
      }
    }, 2000)

    return () => clearInterval(interval)
  }, [])

  const toggleConnection = () => {
    setIsConnected(!isConnected)
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-pink-50 to-blue-50 p-4">
      <div className="max-w-7xl mx-auto space-y-6">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <h1 className="text-3xl font-bold text-gray-900 flex items-center gap-2">
              <Baby className="w-8 h-8 text-pink-600" />
              CareBot Monitoring System
            </h1>
            <p className="text-gray-600 mt-1">Real-time baby monitoring with AI-powered insights</p>
          </div>
          <div className="flex items-center gap-3">
            <div className="flex items-center gap-2">
              <div className={`w-3 h-3 rounded-full ${isConnected ? "bg-green-500" : "bg-red-500"}`}></div>
              <span className="text-sm font-medium">{isConnected ? "Connected" : "Disconnected"}</span>
            </div>
            {activeAlerts > 0 && (
              <Badge variant="destructive" className="flex items-center gap-1">
                <AlertTriangle className="w-3 h-3" />
                {activeAlerts} Alert{activeAlerts > 1 ? "s" : ""}
              </Badge>
            )}
            <Button
              onClick={toggleConnection}
              variant={isConnected ? "destructive" : "default"}
              className="flex items-center gap-2"
            >
              <Activity className="w-4 h-4" />
              {isConnected ? "Disconnect" : "Connect"}
            </Button>
          </div>
        </div>

        {/* Quick Status Overview */}
        <AlertsOverview isConnected={isConnected} activeAlerts={activeAlerts} />

        {/* Main Content */}
        <Tabs defaultValue="live" className="space-y-6">
          <TabsList className="grid w-full grid-cols-4 lg:grid-cols-8 lg:w-full">
            <TabsTrigger value="live">Live Feed</TabsTrigger>
            <TabsTrigger value="audio-visual">Audio/Visual</TabsTrigger>
            <TabsTrigger value="movement">Movement</TabsTrigger>
            <TabsTrigger value="vitals">Vitals</TabsTrigger>
            <TabsTrigger value="geofencing">Safety</TabsTrigger>
            <TabsTrigger value="entertainment">Entertainment</TabsTrigger>
            <TabsTrigger value="device">Device</TabsTrigger>
            <TabsTrigger value="history">History</TabsTrigger>
          </TabsList>

          <TabsContent value="live" className="space-y-6">
            <LiveFeedPanel isConnected={isConnected} />
          </TabsContent>

          <TabsContent value="audio-visual" className="space-y-6">
            <AudioVisualPanel isConnected={isConnected} />
          </TabsContent>

          <TabsContent value="movement" className="space-y-6">
            <MovementPanel isConnected={isConnected} />
          </TabsContent>

          <TabsContent value="vitals" className="space-y-6">
            <VitalsPanel isConnected={isConnected} />
          </TabsContent>

          <TabsContent value="geofencing" className="space-y-6">
            <GeofencingPanel isConnected={isConnected} />
          </TabsContent>

          <TabsContent value="entertainment" className="space-y-6">
            <EntertainmentPanel isConnected={isConnected} />
          </TabsContent>

          <TabsContent value="device" className="space-y-6">
            <DeviceStatusPanel isConnected={isConnected} />
          </TabsContent>

          <TabsContent value="history" className="space-y-6">
            <HistoryPanel isConnected={isConnected} />
          </TabsContent>
        </Tabs>
      </div>
    </div>
  )
}
