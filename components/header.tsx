"use client"

import { useState, useEffect } from "react"
import Link from "next/link"
import Image from "next/image"
import { Menu, X } from "lucide-react"
import { Button } from "@/components/ui/button"

export function Header() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [imageError, setImageError] = useState(false)

  useEffect(() => {
    if (menuOpen) {
      document.body.style.overflow = "hidden"
    } else {
      document.body.style.overflow = ""
    }
    return () => {
      document.body.style.overflow = ""
    }
  }, [menuOpen])

  return (
    <>
      <header className="sticky top-0 z-50 w-full bg-white border-b-2 border-amber-200 shadow-md">
        <div className="mx-auto flex h-16 md:h-20 max-w-7xl items-center justify-between px-3 md:px-8">
          <Link href="/" className="flex items-center gap-3 shrink-0 group">
            <div className="relative h-10 w-10 md:h-12 md:w-12">
              {!imageError ? (
                <Image
                  src="/images/Ashar Pulse Eco Club Activity Tracker.jpg"
                  alt="Ashar Pulse Logo"
                  fill
                  className="object-contain"
                  sizes="(max-width: 768px) 40px, 48px"
                  onError={() => setImageError(true)}
                />
              ) : (
                <div className="h-full w-full flex items-center justify-center">
                  <span className="text-lg md:text-xl font-bold text-amber-600">AP</span>
                </div>
              )}
            </div>
            <div className="flex flex-col">
              <span className="font-mono text-base md:text-lg font-bold leading-tight text-gray-900 group-hover:text-amber-600 transition-colors">
                Ashar Pulse
              </span>
              <span className="text-[10px] md:text-xs leading-tight text-gray-500">
                Eco Club Tracker
              </span>
            </div>
          </Link>

          <nav className="hidden md:flex items-center gap-1">
            <Link href="/" className="rounded-md px-3 py-2 text-sm font-medium text-gray-700 transition-colors hover:bg-amber-50 hover:text-amber-600 min-h-11 inline-flex items-center">Home</Link>
            <Link href="/ashar-dashboard" className="rounded-md px-3 py-2 text-sm font-medium text-gray-700 transition-colors hover:bg-amber-50 hover:text-amber-600 min-h-11 inline-flex items-center">Dashboard</Link>
            <Link href="/admin" className="rounded-md px-3 py-2 text-sm font-medium text-gray-700 transition-colors hover:bg-amber-50 hover:text-amber-600 min-h-11 inline-flex items-center">Admin</Link>
            <Link href="/reports" className="rounded-md px-3 py-2 text-sm font-medium text-gray-700 transition-colors hover:bg-amber-50 hover:text-amber-600 min-h-11 inline-flex items-center">Reports</Link>
          </nav>

          <div className="hidden md:flex items-center gap-3">
            <Button size="sm" className="bg-amber-600 hover:bg-amber-700 text-white" asChild>
              <Link href="/login?type=member">Project Login</Link>
            </Button>
            <Button size="sm" className="bg-amber-600 hover:bg-amber-700 text-white" asChild>
              <Link href="/login?type=officer">Officer Login</Link>
            </Button>
          </div>

          <button
            className="flex items-center justify-center rounded-md p-2 text-gray-700 hover:bg-gray-100 md:hidden min-h-11 min-w-11"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle menu"
          >
            {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </header>

      {menuOpen && (
        <div className="fixed inset-x-0 top-16 z-40 md:hidden">
          <div className="bg-white shadow-xl border-b border-gray-200">
            <div className="px-4 py-3">
              <nav className="flex flex-col gap-1">
                <Link href="/" className="rounded-lg px-4 py-3 text-base font-medium text-gray-700 hover:bg-amber-50 hover:text-amber-600 transition-colors min-h-11 flex items-center" onClick={() => setMenuOpen(false)}>Home</Link>
                <Link href="/ashar-dashboard" className="rounded-lg px-4 py-3 text-base font-medium text-gray-700 hover:bg-amber-50 hover:text-amber-600 transition-colors min-h-11 flex items-center" onClick={() => setMenuOpen(false)}>Dashboard</Link>
                <Link href="/admin" className="rounded-lg px-4 py-3 text-base font-medium text-gray-700 hover:bg-amber-50 hover:text-amber-600 transition-colors min-h-11 flex items-center" onClick={() => setMenuOpen(false)}>Admin</Link>
                <Link href="/reports" className="rounded-lg px-4 py-3 text-base font-medium text-gray-700 hover:bg-amber-50 hover:text-amber-600 transition-colors min-h-11 flex items-center" onClick={() => setMenuOpen(false)}>Reports</Link>
              </nav>
              <div className="mt-3 flex flex-col gap-2">
                <Button className="w-full bg-amber-600 hover:bg-amber-700 text-white" asChild>
                  <Link href="/login?type=member" onClick={() => setMenuOpen(false)}>Project Login</Link>
                </Button>
                <Button className="w-full bg-amber-600 hover:bg-amber-700 text-white" asChild>
                  <Link href="/login?type=officer" onClick={() => setMenuOpen(false)}>Officer Login</Link>
                </Button>
              </div>
            </div>
          </div>
          <div className="fixed inset-0 -z-10 bg-black/30" onClick={() => setMenuOpen(false)} />
        </div>
      )}
    </>
  )
}