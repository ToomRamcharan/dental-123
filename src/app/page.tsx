'use client'

import React, { useState, useEffect } from 'react'
import Motion from '../components/Motion'
import Navbar from '../components/Navbar'
import Hero from '../components/Hero'
import About from '../components/About'
import Services from '../components/Services'
import Doctors from '../components/Doctors'
import Technology from '../components/Technology'
import Testimonials from '../components/Testimonials'
import Gallery from '../components/Gallery'
import FAQ from '../components/FAQ'
import Contact from '../components/Contact'
import GoogleMap from '../components/GoogleMap'
import Footer from '../components/Footer'
import WhatsAppCTA from '../components/WhatsAppCTA'

export default function Home() {
  const [mounted, setMounted] = useState(false)
  useEffect(() => { setMounted(true) }, [])

  if (!mounted) return null

  const siteConfig = {
    clinicName: "National Dental Care - Madinaguda",
    phone: "+914041420000",
    email: "",
    address: "Madinaguda, Hyderabad",
    city: "Hyderabad",
    pincode: "500049",
    rating: "4.8",
    waLink: "https://wa.me/914041420000",
    designFamily: "Glassmorphism",
    navType: "Floating",
    heroType: "Luxury Banner",
    servicesType: "Tabs",
    footerType: "Wave",
    colors: {"primary": "#0D9488", "primary_light": "#5EEAD4", "secondary": "#14B8A6", "secondary_light": "#99F6E4", "accent": "#0F766E", "bg": "#F0FDF4", "bg_dark": "#042F2E", "fg": "#1E293B", "fg_muted": "#6B7280", "border": "#D1FAE5", "white": "#FFFFFF"},
  }

  return (
    <main id="main-content" className="min-h-screen bg-bg-site text-foreground">
      <Navbar config={siteConfig} />
      <Hero config={siteConfig} />
      <About config={siteConfig} />
      <Services config={siteConfig} />
      <Doctors config={siteConfig} />
      <Technology config={siteConfig} />
      <Testimonials config={siteConfig} />
      <Gallery config={siteConfig} />
      <FAQ config={siteConfig} />
      <Contact config={siteConfig} />
      <GoogleMap config={siteConfig} />
      <Footer config={siteConfig} />
      <WhatsAppCTA config={siteConfig} />
    </main>
  )
}
