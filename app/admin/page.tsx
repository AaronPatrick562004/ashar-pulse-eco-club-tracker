"use client"

import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import {
  Shield,
  Building2,
  CalendarCheck,
  Users,
  Sparkles,
} from "lucide-react"
import { asharEcoClubs } from "../ashar-dashboard/page"

export default function AdminDashboardPage() {
  const totalEcoClubs = asharEcoClubs.length
  const totalActivities = asharEcoClubs.reduce((sum, club) => sum + club.activitiesCompleted, 0)
  const totalVolunteers = asharEcoClubs.reduce((sum, club) => sum + club.volunteers, 0)
  const avgRating = (asharEcoClubs.reduce((sum, club) => sum + club.rating, 0) / asharEcoClubs.length).toFixed(1)

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      <main className="mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:px-8">
        <div className="mb-6">
          <h1 className="text-2xl font-bold text-gray-900">Admin</h1>
          <p className="text-sm text-gray-600">Monitor all eco-club activities and sustainability initiatives</p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
          <Card>
            <CardContent className="p-4">
              <div className="flex items-center gap-3">
                <div className="p-2 rounded-lg bg-amber-100">
                  <Building2 className="h-5 w-5 text-amber-600" />
                </div>
                <div>
                  <p className="text-xs text-gray-500">Eco-Clubs Registered</p>
                  <p className="text-2xl font-bold text-gray-900">{totalEcoClubs}</p>
                </div>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-4">
              <div className="flex items-center gap-3">
                <div className="p-2 rounded-lg bg-amber-100">
                  <CalendarCheck className="h-5 w-5 text-amber-600" />
                </div>
                <div>
                  <p className="text-xs text-gray-500">Total Activities</p>
                  <p className="text-2xl font-bold text-gray-900">{totalActivities}</p>
                </div>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-4">
              <div className="flex items-center gap-3">
                <div className="p-2 rounded-lg bg-amber-100">
                  <Users className="h-5 w-5 text-amber-600" />
                </div>
                <div>
                  <p className="text-xs text-gray-500">Active Volunteers</p>
                  <p className="text-2xl font-bold text-gray-900">{totalVolunteers.toLocaleString()}</p>
                </div>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-4">
              <div className="flex items-center gap-3">
                <div className="p-2 rounded-lg bg-amber-100">
                  <Sparkles className="h-5 w-5 text-amber-600" />
                </div>
                <div>
                  <p className="text-xs text-gray-500">Average Rating</p>
                  <p className="text-2xl font-bold text-gray-900">{avgRating}⭐</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Shield className="h-5 w-5 text-amber-600" />
              All Eco-Clubs
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {asharEcoClubs.map((club) => (
                <div key={club.id} className="border rounded-lg p-4 hover:shadow-md transition-shadow">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                    <div>
                      <h3 className="font-semibold text-gray-900">{club.name}</h3>
                      <p className="text-sm text-gray-500">{club.location}</p>
                    </div>
                    <div className="flex flex-wrap gap-2">
                      <Badge className="bg-amber-100 text-amber-700">
                        <Sparkles className="h-3 w-3 inline mr-1" />
                        Active
                      </Badge>
                      <Badge className="bg-gray-100 text-gray-700">
                        {club.activitiesCompleted} Activities
                      </Badge>
                      <Badge className="bg-gray-100 text-gray-700">
                        {club.volunteers} Volunteers
                      </Badge>
                      <Badge className="bg-gray-100 text-gray-700">
                        {club.rating}⭐ Rating
                      </Badge>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </main>
      <Footer />
    </div>
  )
}