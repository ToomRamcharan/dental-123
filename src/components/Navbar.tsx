"use client"
import { useState, useEffect } from "react"
import { Menu, X } from "lucide-react"

export default function Navbar({ config }: { config: any }) {
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  useEffect(() => {
    const h = () => setScrolled(window.scrollY > 100)
    window.addEventListener("scroll", h); return () => window.removeEventListener("scroll", h)
  }, [])
  return (
    <>
      <div className="h-16"></div>
      <nav className={`"fixed top-4 left-4 right-4 z-50 transition-all duration-300 ${scrolled ? "bg-white/80 backdrop-blur-xl shadow-xl border border-white/20" : "bg-white/60 backdrop-blur-md border border-white/10"} rounded-2xl max-w-6xl mx-auto"`}>
        <div className="px-6 py-3 flex items-center justify-between">
          <a href="#home" className="text-lg font-bold font-heading text-primary">National Dental Care - Madinaguda</a>
          <div className="hidden lg:flex items-center gap-6">
            {["Home","About","Services","Doctors","Testimonials","FAQ","Contact"].map(l => (
              <a key={l} href={`#${l.toLowerCase()}`} className="text-foreground/70 hover:text-primary transition-colors text-sm">{l}</a>
            ))}
          </div>
          <a href="#contact" className="hidden lg:block bg-primary text-white px-5 py-2 rounded-full text-sm font-medium">Book Now</a>
          <button className="lg:hidden" onClick={() => setMobileOpen(!mobileOpen)}>
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </nav>
      {mobileOpen && <div className="fixed inset-0 z-40 bg-white/95 backdrop-blur-xl pt-20 px-6 space-y-4">...components...</div>}
    </>
  )
}
