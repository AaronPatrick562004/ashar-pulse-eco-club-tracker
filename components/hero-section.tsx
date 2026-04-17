"use client"

import Image from "next/image"
import Link from "next/link"
import { ArrowRight, Users, CalendarDays, Award, Building2, Sparkles } from "lucide-react"

export function HeroSection() {
  const stats = {
    totalCommunities: 89,
    activeEcoClubs: 76,
    activitiesThisMonth: 124,
    volunteersEngaged: 18750,
  }

  return (
    <section className="relative overflow-hidden min-h-[80vh] flex items-center">
      <div className="absolute inset-0 z-0">
        <Image
          src="/images/hero-eco.jpg"
          alt="Ashar Pulse eco-club activities"
          fill
          className="object-cover"
          priority
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-black/50" />
      </div>

      <div className="relative z-10 w-full mx-auto max-w-7xl px-4 py-12 sm:py-16 lg:px-8 lg:py-24">
        <div className="max-w-3xl">
          <div className="mb-4 inline-flex items-center gap-2 rounded-full bg-white/20 backdrop-blur-sm px-4 py-1.5 text-sm text-white">
            <Sparkles className="h-4 w-4 text-amber-300" />
            <span>Ashar Pulse | Sustainable Living Initiative</span>
          </div>

          <h1 className="text-balance font-mono text-3xl font-bold tracking-tight sm:text-4xl lg:text-5xl xl:text-6xl">
            <span className="text-amber-400">Ashar Pulse</span>
            <span className="block text-white">Eco Club Tracker</span>
          </h1>

          <p className="mt-4 text-pretty text-base leading-relaxed text-white/90 sm:text-lg lg:text-xl max-w-2xl">
            A vibrant digital platform for Ashar Group to monitor, track, and celebrate 
            Eco-Club activities across all residential communities. Making sustainability fun and engaging!
          </p>

          <div className="mt-8 flex flex-wrap gap-3">
            <Link
              href="/ashar-dashboard"
              className="inline-flex items-center gap-2 bg-amber-600 hover:bg-amber-700 text-white font-semibold px-6 py-3 rounded-lg transition-all min-h-11"
            >
              Dashboard
              <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              href="/admin"
              className="inline-flex items-center gap-2 bg-white hover:bg-gray-100 text-gray-800 px-6 py-3 rounded-lg transition-all min-h-11"
            >
              Admin
            </Link>
          </div>

          <div className="mt-12 grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-4">
            <div className="rounded-xl bg-white/10 backdrop-blur-sm border border-white/30 p-3 sm:p-4 transition-all hover:bg-white/20">
              <Building2 className="mb-2 h-4 w-4 sm:h-5 sm:w-5 text-amber-300" />
              <p className="font-mono text-base sm:text-xl md:text-2xl font-bold text-white">{stats.totalCommunities}</p>
              <p className="mt-1 text-[10px] sm:text-xs text-white/80">Communities</p>
            </div>
            <div className="rounded-xl bg-white/10 backdrop-blur-sm border border-white/30 p-3 sm:p-4 transition-all hover:bg-white/20">
              <Award className="mb-2 h-4 w-4 sm:h-5 sm:w-5 text-amber-300" />
              <p className="font-mono text-base sm:text-xl md:text-2xl font-bold text-white">{stats.activeEcoClubs}</p>
              <p className="mt-1 text-[10px] sm:text-xs text-white/80">Active Eco Clubs</p>
            </div>
            <div className="rounded-xl bg-white/10 backdrop-blur-sm border border-white/30 p-3 sm:p-4 transition-all hover:bg-white/20">
              <CalendarDays className="mb-2 h-4 w-4 sm:h-5 sm:w-5 text-amber-300" />
              <p className="font-mono text-base sm:text-xl md:text-2xl font-bold text-white">{stats.activitiesThisMonth}</p>
              <p className="mt-1 text-[10px] sm:text-xs text-white/80">Activities This Month</p>
            </div>
            <div className="rounded-xl bg-white/10 backdrop-blur-sm border border-white/30 p-3 sm:p-4 transition-all hover:bg-white/20">
              <Users className="mb-2 h-4 w-4 sm:h-5 sm:w-5 text-amber-300" />
              <p className="font-mono text-base sm:text-xl md:text-2xl font-bold text-white">{stats.volunteersEngaged.toLocaleString()}</p>
              <p className="mt-1 text-[10px] sm:text-xs text-white/80">Volunteers Engaged</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}