"use client"

import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import {
  BarChart3,
  TrendingUp,
  Award,
  Star,
  Download,
  FileText,
  Sparkles,
} from "lucide-react"
import { Button } from "@/components/ui/button"

// Define the eco-club data directly in this file
const asharEcoClubs = [
  {
    id: 1,
    name: "Ashar Pulse - The Green Titans",
    location: "Andheri West, Mumbai",
    coordinator: "Kavya Singh",
    phone: "+91 98765 43210",
    email: "kavya.singh@asharpulse.com",
    volunteers: 189,
    activitiesCompleted: 12,
    rating: 4.9,
  },
  {
    id: 2,
    name: "Ashar Pulse - Eco Rangers",
    location: "Powai, Mumbai",
    coordinator: "Arjun Nair",
    phone: "+91 98765 43211",
    email: "arjun.nair@asharpulse.com",
    volunteers: 156,
    activitiesCompleted: 9,
    rating: 4.8,
  },
  {
    id: 3,
    name: "Ashar Pulse - Nature's Warriors",
    location: "Thane West, Mumbai",
    coordinator: "Riya Kapoor",
    phone: "+91 98765 43212",
    email: "riya.kapoor@asharpulse.com",
    volunteers: 210,
    activitiesCompleted: 15,
    rating: 5.0,
  },
]

export default function ReportsPage() {
  const totalActivities = asharEcoClubs.reduce((sum, club) => sum + club.activitiesCompleted, 0)
  const totalVolunteers = asharEcoClubs.reduce((sum, club) => sum + club.volunteers, 0)
  const avgRating = (asharEcoClubs.reduce((sum, club) => sum + club.rating, 0) / asharEcoClubs.length).toFixed(1)
  const bestEcoClub = asharEcoClubs.reduce((best, club) => club.rating > best.rating ? club : best, asharEcoClubs[0])

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      <main className="mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">Reports</h1>
            <p className="text-sm text-gray-600">Eco-club performance insights and sustainability metrics</p>
          </div>
          <a 
            href="/reports/ashar-pulse-eco-club-report.csv"
            download
            className="inline-flex items-center justify-center gap-2 bg-amber-600 hover:bg-amber-700 text-white font-semibold px-4 py-2 rounded-md transition-colors min-h-11"
          >
            <Download className="h-4 w-4" />
            Export Report
          </a>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
          <Card>
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-xs text-gray-500">Total Activities</p>
                  <p className="text-2xl font-bold text-gray-900">{totalActivities}</p>
                </div>
                <BarChart3 className="h-8 w-8 text-amber-400" />
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-xs text-gray-500">Active Volunteers</p>
                  <p className="text-2xl font-bold text-gray-900">{totalVolunteers.toLocaleString()}</p>
                </div>
                <TrendingUp className="h-8 w-8 text-amber-400" />
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-xs text-gray-500">Average Rating</p>
                  <p className="text-2xl font-bold text-gray-900">{avgRating}⭐</p>
                </div>
                <Award className="h-8 w-8 text-amber-400" />
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-xs text-gray-500">Active Eco-Clubs</p>
                  <p className="text-2xl font-bold text-gray-900">{asharEcoClubs.length}</p>
                </div>
                <Star className="h-8 w-8 text-amber-400" />
              </div>
            </CardContent>
          </Card>
        </div>

        <Card className="mb-6">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Sparkles className="h-5 w-5 text-amber-500" />
              Best Performing Eco-Club
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="bg-amber-50 border border-amber-200 rounded-lg p-4">
              <h3 className="text-lg font-semibold text-gray-900">{bestEcoClub.name}</h3>
              <p className="text-sm text-gray-600 mb-3">{bestEcoClub.location}</p>
              <div className="flex flex-wrap gap-2">
                <Badge className="bg-amber-100 text-amber-800">
                  Rating: {bestEcoClub.rating}⭐
                </Badge>
                <Badge className="bg-amber-100 text-amber-800">
                  {bestEcoClub.activitiesCompleted} Activities
                </Badge>
                <Badge className="bg-amber-100 text-amber-800">
                  {bestEcoClub.volunteers.toLocaleString()} Volunteers
                </Badge>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <FileText className="h-5 w-5 text-amber-600" />
              Eco-Club Performance Report
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b bg-amber-50">
                    <th className="text-left p-3 font-semibold text-gray-900">Eco-Club</th>
                    <th className="text-left p-3 font-semibold text-gray-900">Location</th>
                    <th className="text-left p-3 font-semibold text-gray-900">Coordinator</th>
                    <th className="text-center p-3 font-semibold text-gray-900">Activities</th>
                    <th className="text-center p-3 font-semibold text-gray-900">Volunteers</th>
                    <th className="text-center p-3 font-semibold text-gray-900">Rating</th>
                  </tr>
                </thead>
                <tbody>
                  {asharEcoClubs.map((club) => (
                    <tr key={club.id} className="border-b hover:bg-amber-50">
                      <td className="p-3 font-medium text-gray-900">{club.name}</td>
                      <td className="p-3 text-gray-600">{club.location}</td>
                      <td className="p-3 text-gray-600">{club.coordinator}</td>
                      <td className="p-3 text-center text-gray-600">{club.activitiesCompleted}</td>
                      <td className="p-3 text-center text-gray-600">{club.volunteers.toLocaleString()}</td>
                      <td className="p-3 text-center">
                        <Badge className="bg-amber-100 text-amber-700">{club.rating}⭐</Badge>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </CardContent>
        </Card>
      </main>
      <Footer />
    </div>
  )
}