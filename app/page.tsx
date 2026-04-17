"use client"

import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { HeroSection } from "@/components/hero-section"
import Image from "next/image"
import Link from "next/link"
import { Download, FileText, Leaf, Users, CalendarDays, Award, Sparkles, Recycle, Droplets, Trees, Home, ArrowRight } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"

export default function HomePage() {
  const stats = {
    totalCommunities: 89,
    activeEcoClubs: 76,
    activitiesThisMonth: 124,
    volunteersEngaged: 18750,
    wasteRecycled: 28500,
    treesPlanted: 12450,
    waterSaved: 1560000,
  }

  const objectives = [
    "Develop environmental awareness among residents",
    "Promote sustainable habits and responsible behavior",
    "Encourage participation in conservation activities",
    "Connect residents with nature and local environment",
    "Support Ashar's sustainability goals",
    "Create eco-friendly residential communities",
  ]

  const activities = [
    { icon: Trees, label: "Tree Plantation", count: 45 },
    { icon: Recycle, label: "Waste Segregation", count: 38 },
    { icon: Droplets, label: "Water Conservation", count: 52 },
    { icon: Leaf, label: "Plastic-Free Drive", count: 31 },
    { icon: Users, label: "Cleanliness Drive", count: 29 },
  ]

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      <main>
        <HeroSection />

        {/* Stats Overview Section */}
        <section className="py-16 bg-white">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold text-gray-900">Our Impact at a Glance</h2>
              <p className="mt-2 text-gray-600">Making a difference together</p>
            </div>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
              <Card className="text-center p-6 hover:shadow-lg transition-shadow">
                <Home className="h-10 w-10 text-amber-600 mx-auto mb-3" />
                <p className="text-3xl font-bold text-gray-900">{stats.totalCommunities}</p>
                <p className="text-sm text-gray-500">Communities</p>
              </Card>
              <Card className="text-center p-6 hover:shadow-lg transition-shadow">
                <Award className="h-10 w-10 text-amber-600 mx-auto mb-3" />
                <p className="text-3xl font-bold text-gray-900">{stats.activeEcoClubs}</p>
                <p className="text-sm text-gray-500">Active Eco Clubs</p>
              </Card>
              <Card className="text-center p-6 hover:shadow-lg transition-shadow">
                <CalendarDays className="h-10 w-10 text-amber-600 mx-auto mb-3" />
                <p className="text-3xl font-bold text-gray-900">{stats.activitiesThisMonth}</p>
                <p className="text-sm text-gray-500">Activities This Month</p>
              </Card>
              <Card className="text-center p-6 hover:shadow-lg transition-shadow">
                <Users className="h-10 w-10 text-amber-600 mx-auto mb-3" />
                <p className="text-3xl font-bold text-gray-900">{stats.volunteersEngaged.toLocaleString()}</p>
                <p className="text-sm text-gray-500">Volunteers Engaged</p>
              </Card>
            </div>
          </div>
        </section>

        {/* Eco Club Objectives */}
        <section className="py-16 bg-gray-50">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold text-gray-900">Eco Club Objectives</h2>
              <p className="mt-2 text-gray-600">Our commitment to a greener future</p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {objectives.map((objective, idx) => (
                <div key={idx} className="flex items-center gap-3 p-4 bg-white rounded-lg shadow-sm hover:shadow-md transition-shadow">
                  <Leaf className="h-6 w-6 text-amber-600 shrink-0" />
                  <span className="text-gray-700">{objective}</span>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Activities Section */}
        <section className="py-16 bg-white">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold text-gray-900">Activities We Track</h2>
              <p className="mt-2 text-gray-600">Each community conducts at least 1 activity per month</p>
            </div>
            <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
              {activities.map((activity, idx) => (
                <div key={idx} className="text-center p-4 bg-gray-50 rounded-lg hover:bg-amber-50 transition-colors">
                  <activity.icon className="h-10 w-10 text-amber-600 mx-auto mb-2" />
                  <p className="font-semibold text-gray-900">{activity.label}</p>
                  <p className="text-sm text-gray-500">{activity.count} activities</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Platform Preview with Image and Links */}
        <section className="py-16 bg-linear-to-r from-amber-50 to-orange-50">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="grid md:grid-cols-2 gap-12 items-center">
              {/* Left Side - Content */}
              <div>
                <p className="text-sm font-semibold uppercase tracking-wider text-amber-600">
                  Platform Preview
                </p>
                <h2 className="text-3xl font-bold text-gray-900 mt-2 mb-4">
                  Built for Every Stakeholder
                </h2>
                <p className="text-gray-600 mb-8">
                  From Eco-Club coordinators logging activities to corporate leadership analyzing trends,
                  the platform serves every level of the residential community hierarchy.
                </p>

                <div className="space-y-4">
                  <Link href="/ashar-dashboard" className="flex items-start gap-4 p-4 bg-white rounded-lg hover:shadow-md transition-all group">
                    <div className="h-10 w-10 bg-amber-100 rounded-full flex items-center justify-center">
                      <Users className="h-5 w-5 text-amber-600" />
                    </div>
                    <div className="flex-1">
                      <h3 className="font-semibold text-gray-900">Eco-Club Coordinators</h3>
                      <p className="text-sm text-gray-600">Log activities, upload photos, manage resident volunteers, and track monthly compliance.</p>
                    </div>
                    <ArrowRight className="h-5 w-5 text-gray-400 group-hover:text-amber-600 group-hover:translate-x-1 transition-all" />
                  </Link>

                  <Link href="/admin" className="flex items-start gap-4 p-4 bg-white rounded-lg hover:shadow-md transition-all group">
                    <div className="h-10 w-10 bg-amber-100 rounded-full flex items-center justify-center">
                      <Award className="h-5 w-5 text-amber-600" />
                    </div>
                    <div className="flex-1">
                      <h3 className="font-semibold text-gray-900">Zonal & Regional Managers</h3>
                      <p className="text-sm text-gray-600">Monitor Eco-Club implementation, view regional analytics, and identify underperforming communities.</p>
                    </div>
                    <ArrowRight className="h-5 w-5 text-gray-400 group-hover:text-amber-600 group-hover:translate-x-1 transition-all" />
                  </Link>

                  <Link href="/reports" className="flex items-start gap-4 p-4 bg-white rounded-lg hover:shadow-md transition-all group">
                    <div className="h-10 w-10 bg-amber-100 rounded-full flex items-center justify-center">
                      <Sparkles className="h-5 w-5 text-amber-600" />
                    </div>
                    <div className="flex-1">
                      <h3 className="font-semibold text-gray-900">Corporate Leadership</h3>
                      <p className="text-sm text-gray-600">Access cross-community analytics, generate reports, and recognize best-performing Eco-Clubs.</p>
                    </div>
                    <ArrowRight className="h-5 w-5 text-gray-400 group-hover:text-amber-600 group-hover:translate-x-1 transition-all" />
                  </Link>
                </div>
              </div>

              {/* Right Side - Image */}
              <div className="relative rounded-xl overflow-hidden shadow-xl">
                <Image
                  src="/images/eco-activities.jpg"
                  alt="Ashar Pulse Eco Club Activities"
                  width={640}
                  height={480}
                  className="w-full h-auto object-cover"
                />
                <div className="absolute inset-0 bg-linear-to-t from-amber-900/30 to-transparent" />
              </div>
            </div>
          </div>
        </section>

        {/* Sustainability Impact */}
        <section className="py-16 bg-white">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
              <Sparkles className="h-12 w-12 text-amber-500 mx-auto mb-4" />
              <h2 className="text-3xl font-bold text-gray-900">Sustainability Impact</h2>
              <p className="mt-2 text-gray-600">Together, we're making a real difference</p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <Card className="text-center p-8">
                <Recycle className="h-12 w-12 text-amber-600 mx-auto mb-4" />
                <p className="text-4xl font-bold text-gray-900">{stats.wasteRecycled.toLocaleString()} kg</p>
                <p className="text-gray-600 mt-2">Waste Recycled</p>
              </Card>
              <Card className="text-center p-8">
                <Trees className="h-12 w-12 text-amber-600 mx-auto mb-4" />
                <p className="text-4xl font-bold text-gray-900">{stats.treesPlanted.toLocaleString()}</p>
                <p className="text-gray-600 mt-2">Trees Planted</p>
              </Card>
              <Card className="text-center p-8">
                <Droplets className="h-12 w-12 text-amber-600 mx-auto mb-4" />
                <p className="text-4xl font-bold text-gray-900">{stats.waterSaved.toLocaleString()} L</p>
                <p className="text-gray-600 mt-2">Water Saved</p>
              </Card>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="bg-linear-to-r from-amber-700 to-amber-600 py-16 lg:py-20">
          <div className="mx-auto max-w-7xl px-4 text-center lg:px-8">
            <h2 className="text-balance font-mono text-3xl font-bold text-white lg:text-4xl">
              Ready to Make a Difference?
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-pretty leading-relaxed text-amber-100">
              Join Ashar Pulse's initiative to create sustainable, eco-friendly residential communities.
              Track activities, engage residents, and make a real impact on the environment.
            </p>
            <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
              <Button className="bg-white text-amber-700 hover:bg-gray-100 font-semibold min-h-11 px-6" asChild>
                <Link href="/ashar-dashboard">
                  <FileText className="mr-2 h-4 w-4" />
                  View Eco Club Dashboard
                </Link>
              </Button>
              <a 
                href="/downloads/ashar-pulse-implementation-guide.pdf"
                download
                className="inline-flex items-center justify-center gap-2 bg-amber-800 hover:bg-amber-900 text-white font-semibold px-6 py-2 rounded-md transition-colors min-h-11"
              >
                <Download className="h-4 w-4" />
                Download Guide
              </a>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  )
}