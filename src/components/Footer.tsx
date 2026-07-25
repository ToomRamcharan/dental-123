"use client"
import { MapPin, Phone, Mail, Heart } from "lucide-react"

export default function Footer({ config }: { config: any }) {
  return (
    <footer className="relative bg-primary text-white pt-0">
      <div className="absolute top-0 left-0 right-0 h-16 bg-gradient-to-t from-primary to-transparent">
        <svg viewBox="0 0 1440 60" className="w-full h-full" preserveAspectRatio="none">
          <path d="M0,30 C360,60 720,0 1440,30 L1440,60 L0,60 Z" fill="white" opacity="0.1"/>
          <path d="M0,40 C360,10 720,50 1440,20 L1440,60 L0,60 Z" fill="white" opacity="0.05"/>
        </svg>
      </div>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-24 pb-8">
        <div className="grid md:grid-cols-3 gap-8 mb-8">
          <div><h3 className="text-xl font-bold font-heading mb-3">{config.clinicName}</h3><p className="text-white/60 text-sm">Premium dental care with a gentle touch.</p></div>
          <div><h4 className="font-semibold mb-3">Quick Links</h4><div className="space-y-1 text-sm text-white/60">{["Home","About","Services","Contact"].map(l => <a key={l} href={`#${l.toLowerCase()}`} className="block hover:text-white">{l}</a>)}</div></div>
          <div><h4 className="font-semibold mb-3">Contact</h4><p className="text-sm text-white/60"><Phone className="w-3 h-3 inline mr-1" /> +914041420000<br /><MapPin className="w-3 h-3 inline mr-1" /> {config.city}</p></div>
        </div>
        <div className="border-t border-white/10 pt-6 text-center text-xs text-white/40">&copy; 2024 {config.clinicName}</div>
      </div>
    </footer>
  )
}
