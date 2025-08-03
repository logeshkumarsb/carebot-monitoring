"use client"

import { useState, useEffect } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { Heart, Thermometer, Activity, Smile } from "lucide-react"
import { Line, LineChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts"

interface VitalsPanelProps {
  isConnected: boolean
}

interface VitalData {
  time: string
  heartRate: number
  respiratoryRate: number
  temperature: number
}

export function VitalsPanel({ isConnected }: VitalsPanelProps) {
  const [heartRate, setHeartRate] = useState(120)
  const [respiratoryRate, setRespiratoryRate] = useState(30)
  const [temperature, setTemperature] = useState(36.8)
  const [emotionScore, setEmotionScore] = useState("Calm")
  const [vitalsData, setVitalsData] = useState<VitalData[]>([])

  useEffect(() => {
    if (!isConnected) return

    const interval = setInterval(() => {
      const newHeartRate = 110 + Math.floor(Math.random() * 20)
      const newRespiratoryRate = 25 + Math.floor(Math.random() * 10)
      const newTemperature = 36.5 + Math.random() * 0.8

      setHeartRate(newHeartRate)
      setRespiratoryRate(newRespiratoryRate)
      setTemperature(newTemperature)

      const emotions = ["Calm", "Happy", "Distressed", "Sleepy"]
      if (Math.random() < 0.2) {
        setEmotionScore(emotions[Math.floor(Math.random() * emotions.length)])
      }

      const now = new Date()
      const newDataPoint: VitalData = {
        time: now.toLocaleTimeString(),
        heartRate: newHeartRate,
        respiratoryRate: newRespiratoryRate,
        temperature: newTemperature,
      }

      setVitalsData((prev) => [...prev.slice(-19), newDataPoint])
    }, 3000)

    return () => clearInterval(interval)
  }, [isConnected])

  const getEmotionColor = (emotion: string) => {
    switch (emotion) {
      case "Happy":
        return "text-green-600 bg-green-50"
      case "Distressed":
        return "text-red-600 bg-red-50"
      case "Sleepy":
        return "text-blue-600 bg-blue-50"
      default:
        return "text-gray-600 bg-gray-50"
    }
  }

  const getVitalStatus = (vital: string, value: number) => {
    switch (vital) {
      case "heartRate":
        if (value < 100 || value > 160) return "destructive"
        return "default"
      case "respiratoryRate":
        if (value < 20 || value > 40) return "destructive"
        return "default"
      case "temperature":
        if (value < 36.0 || value > 37.5) return "destructive"
        return "default"
      default:
        return "default"
    }
  }

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
      {/* Current Vitals */}
      <div className="space-y-4">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Heart className="w-5 h-5" />
              Heart Rate
            </CardTitle>
            <CardDescription>Non-contact estimation via camera analysis</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="flex items-center justify-between mb-4">
              <div className="text-3xl font-bold">{heartRate}</div>
              <div className="text-sm text-gray-600">BPM</div>
            </div>
            <Progress value={((heartRate - 80) / 80) * 100} className="h-2 mb-2" />
            <div className="flex justify-between text-xs text-gray-500">
              <span>Normal: 100-160 BPM</span>
              <Badge variant={getVitalStatus("heartRate", heartRate)}>
                {heartRate < 100 || heartRate > 160 ? "Alert" : "Normal"}
              </Badge>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Activity className="w-5 h-5" />
              Respiratory Rate
            </CardTitle>
            <CardDescription>Breathing pattern analysis</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="flex items-center justify-between mb-4">
              <div className="text-3xl font-bold">{respiratoryRate}</div>
              <div className="text-sm text-gray-600">BrPM</div>
            </div>
            <Progress value={((respiratoryRate - 15) / 25) * 100} className="h-2 mb-2" />
            <div className="flex justify-between text-xs text-gray-500">
              <span>Normal: 20-40 BrPM</span>
              <Badge variant={getVitalStatus("respiratoryRate", respiratoryRate)}>
                {respiratoryRate < 20 || respiratoryRate > 40 ? "Alert" : "Normal"}
              </Badge>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Thermometer className="w-5 h-5" />
              Body Temperature
            </CardTitle>
            <CardDescription>IR sensor estimation</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="flex items-center justify-between mb-4">
              <div className="text-3xl font-bold">{temperature.toFixed(1)}</div>
              <div className="text-sm text-gray-600">°C</div>
            </div>
            <Progress value={((temperature - 35) / 3) * 100} className="h-2 mb-2" />
            <div className="flex justify-between text-xs text-gray-500">
              <span>Normal: 36.0-37.5°C</span>
              <Badge variant={getVitalStatus("temperature", temperature)}>
                {temperature < 36.0 || temperature > 37.5 ? "Alert" : "Normal"}
              </Badge>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Smile className="w-5 h-5" />
              Emotion & Mood
            </CardTitle>
            <CardDescription>AI-powered emotion recognition</CardDescription>
          </CardHeader>
          <CardContent>
            <div className={`text-center p-4 rounded-lg ${getEmotionColor(emotionScore)}`}>
              <div className="text-2xl font-bold">{emotionScore}</div>
              <div className="text-sm">Current Mood</div>
            </div>
            <div className="grid grid-cols-2 gap-2 mt-4">
              <div className="text-center p-2 bg-gray-50 rounded">
                <div className="text-sm font-medium">Comfort Level</div>
                <div className="text-xs text-gray-600">High</div>
              </div>
              <div className="text-center p-2 bg-gray-50 rounded">
                <div className="text-sm font-medium">Activity Level</div>
                <div className="text-xs text-gray-600">Low</div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Vitals Chart */}
      <Card>
        <CardHeader>
          <CardTitle>Vitals Trend</CardTitle>
          <CardDescription>Real-time monitoring over the last hour</CardDescription>
        </CardHeader>
        <CardContent>
          {vitalsData.length > 0 ? (
            <div className="h-[400px]">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={vitalsData}>
                  <XAxis dataKey="time" tick={{ fontSize: 12 }} />
                  <YAxis tick={{ fontSize: 12 }} />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: "white",
                      border: "1px solid #e5e7eb",
                      borderRadius: "6px",
                    }}
                  />
                  <Line type="monotone" dataKey="heartRate" stroke="#ef4444" strokeWidth={2} name="Heart Rate (BPM)" />
                  <Line
                    type="monotone"
                    dataKey="respiratoryRate"
                    stroke="#3b82f6"
                    strokeWidth={2}
                    name="Respiratory Rate (BrPM)"
                  />
                </LineChart>
              </ResponsiveContainer>
            </div>
          ) : (
            <div className="h-[400px] flex items-center justify-center text-gray-500">
              <div className="text-center">
                <Activity className="w-12 h-12 mx-auto mb-4 opacity-50" />
                <p>Collecting vitals data...</p>
                <p className="text-sm">Charts will appear as data is gathered</p>
              </div>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  )
}
