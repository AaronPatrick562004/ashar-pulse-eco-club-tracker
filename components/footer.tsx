"use client"

import { useState } from "react"
import Link from "next/link"
import Image from "next/image"
import { Phone, Mail, MapPin, Leaf } from "lucide-react"

export function Footer() {
  const [imageError, setImageError] = useState(false)

  return (
    <footer className="bg-[#0f172a] border-t border-gray-800 w-full overflow-hidden">
      <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8 py-6 md:py-10">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-y-6 gap-x-6 lg:gap-8">
          
          {/* Left Column - Logo + Description */}
          <div className="lg:col-span-5 space-y-3 flex flex-col items-center sm:items-start text-center sm:text-left">
            <div className="flex flex-col sm:flex-row items-center sm:items-start gap-4">
              <div className="relative h-12 w-12 sm:h-14 sm:w-14 shrink-0">
                {!imageError ? (
                  <Image
                    src="/images/Ashar Pulse Eco Club Activity Tracker.jpg"
                    alt="Ashar Pulse Logo"
                    fill
                    className="object-contain"
                    onError={() => setImageError(true)}
                    loading="lazy"
                    sizes="(max-width: 640px) 48px, 56px"
                  />
                ) : (
                  <div className="h-full w-full flex items-center justify-center bg-amber-400/10 rounded-lg">
                    <span className="text-xl font-bold text-amber-400">AP</span>
                  </div>
                )}
              </div>

              <div className="flex flex-col">
                <h2 className="text-base sm:text-xl lg:text-2xl font-bold text-white leading-tight">
                  Ashar Pulse
                </h2>
                <span className="text-xs sm:text-sm text-amber-400 font-medium tracking-wide uppercase">
                  Eco Club Tracker
                </span>
              </div>
            </div>

            <p className="text-sm text-gray-400 leading-relaxed max-w-md">
              Ashar Pulse is committed to making sustainability fun and engaging.
              Our Eco Club Tracker platform promotes environmental awareness.
            </p>
          </div>

          {/* Middle Column - Registered Office */}
          <div className="lg:col-span-4 text-center sm:text-left">
            <h3 className="text-amber-400 font-bold text-[11px] sm:text-xs uppercase tracking-[0.2em]">
              Registered Office
            </h3>

            <div className="space-y-1.5 mt-2">
              {/* Location */}
              <div className="flex items-start justify-center sm:justify-start gap-2">
                <MapPin className="h-4 w-4 text-amber-400 shrink-0 mt-0.5" />
                <address className="not-italic text-sm text-gray-400 leading-relaxed">
                  B Wing, 11th Floor, Ashar IT Park,<br />
                  Road No. 16Z, Wagle Industrial Estate,<br />
                  Thane West, Mumbai - 400604,<br />
                  Maharashtra, India
                </address>
              </div>

              {/* Phone */}
              <a
                href="tel:+911234567890"
                className="flex items-center justify-center sm:justify-start gap-2 group"
              >
                <Phone className="h-4 w-4 text-amber-400 shrink-0" />
                <span className="text-sm text-gray-400 group-hover:text-amber-400 transition-colors">
                  +91 1234567890
                </span>
              </a>

              {/* Email */}
              <a
                href="mailto:sustainability@asharpulse.com"
                className="flex items-center justify-center sm:justify-start gap-2 group"
              >
                <Mail className="h-4 w-4 text-amber-400 shrink-0" />
                <span className="text-sm text-gray-400 group-hover:text-amber-400 transition-colors break-all">
                  sustainability@asharpulse.com
                </span>
              </a>
            </div>
          </div>

          {/* Right Column - Platform */}
          <div className="lg:col-span-3 text-center sm:text-left">
            <h3 className="text-amber-400 font-bold text-[11px] sm:text-xs uppercase tracking-[0.2em]">
              Platform
            </h3>

            <div className="">
              <nav aria-label="Footer navigation">
                <ul className="flex flex-col ">
                  {[
                    { label: "Home", href: "/" },
                    { label: "Dashboard", href: "/ashar-dashboard" },
                    { label: "Admin", href: "/admin" },
                    { label: "Reports", href: "/reports" },
                    { label: "Login", href: "/login" },
                  ].map(({ label, href }) => (
                    <li key={href}>
                      <Link
                        href={href}
                        className="flex text-sm text-gray-400 hover:text-amber-400 transition-colors items-center justify-center sm:justify-start"
                      >
                        {label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </nav>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-6 pt-4 border-t border-gray-800/50">
          <div className="flex flex-col md:flex-row justify-between items-center gap-3">
            <p className="text-[10px] sm:text-xs text-gray-500 text-center order-2 md:order-1">
              © {new Date().getFullYear()} Ashar Group. All rights reserved.
            </p>

            <div className="flex items-center justify-center gap-2 order-1 md:order-2">
              <Leaf className="h-3.5 w-3.5 text-green-500 shrink-0" />
              <p className="text-[10px] sm:text-xs text-gray-500 text-center italic">
                Ashar Pulse - Eco Club Initiative | Making sustainability fun & engaging
              </p>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}
