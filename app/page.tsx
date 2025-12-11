"use client"

import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"
import {
  Search,
  FileText,
  CreditCard,
  Car,
  Building2,
  ShieldAlert,
  Users,
  MapPin,
  ShieldCheck,
  Calculator,
  GraduationCap,
  CheckCircle2,
  Clock,
  FileCheck,
  Download,
  Wifi,
  Zap,
  MessageCircle,
  Mic,
  AlertTriangle,
  ChevronLeft,
  ChevronRight,
  DollarSign,
} from "lucide-react"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { useEffect, useRef, useState } from "react"

function CivicLogo() {
  return (
    <div className="flex items-center gap-2 animate-logo-fade">
      <div className="relative">
        <ShieldCheck className="h-8 w-8 text-[#006C70]" />
        <MapPin className="absolute -bottom-1 -right-1 h-4 w-4 text-[#E6B325]" />
      </div>
      <span className="text-2xl font-extrabold text-[#006C70]">CivicAccess</span>
    </div>
  )
}

export default function HomePage() {
  const [isSearchFocused, setIsSearchFocused] = useState(false)
  const [searchValue, setSearchValue] = useState("")
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const carouselRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("animate-in")
          }
        })
      },
      { threshold: 0.1, rootMargin: "0px 0px -50px 0px" },
    )

    const sections = document.querySelectorAll(".observe-section")
    sections.forEach((section) => observer.observe(section))

    return () => observer.disconnect()
  }, [])

  const scrollCarousel = (direction: "left" | "right") => {
    if (carouselRef.current) {
      const scrollAmount = 280
      const newScrollPosition =
        direction === "left"
          ? carouselRef.current.scrollLeft - scrollAmount
          : carouselRef.current.scrollLeft + scrollAmount

      carouselRef.current.scrollTo({
        left: newScrollPosition,
        behavior: "smooth",
      })
    }
  }

  return (
    <div className="min-h-screen flex flex-col bg-[#F8FAF9]">
      <Navbar />

      <section className="relative overflow-hidden bg-gradient-to-br from-[#006C70] via-[#009879] to-[#E6B325] animate-gradient-slow">
        <div className="absolute inset-0 african-pattern-dots text-white pointer-events-none" />
        <div className="absolute inset-0 opacity-20">
          <div className="absolute top-20 left-10 w-72 h-72 bg-white rounded-full blur-3xl animate-pulse-slow" />
          <div className="absolute bottom-20 right-10 w-96 h-96 bg-[#009879] rounded-full blur-3xl animate-pulse-slow" />
        </div>

        <div className="relative px-4 py-16 md:py-24">
          <div className="max-w-4xl mx-auto text-center">
            <div className="mb-8 animate-fade-in">
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-white mb-4 text-balance leading-tight">
                Find Verified Government Information in One Place
              </h1>
              <p className="text-lg md:text-xl text-white/95 mb-10 font-medium text-pretty">
                Requirements, fees, timelines, locations — all clear and accessible.
              </p>
            </div>

            <div className="relative max-w-2xl mx-auto mb-8 animate-slide-up delay-200">
              <div className="relative group">
                <Search
                  className={`absolute left-5 top-1/2 -translate-y-1/2 text-slate-400 h-6 w-6 transition-all duration-300 ease-motion ${
                    isSearchFocused ? "scale-110 text-[#006C70]" : ""
                  } ${searchValue ? "animate-bounce-subtle" : ""}`}
                />
                <Input
                  type="search"
                  placeholder="Search for a service… (e.g., Passport, NCRA, Driver's License)"
                  value={searchValue}
                  onChange={(e) => setSearchValue(e.target.value)}
                  onFocus={() => setIsSearchFocused(true)}
                  onBlur={() => setIsSearchFocused(false)}
                  className={`pl-14 pr-6 py-7 text-base md:text-lg rounded-2xl shadow-2xl bg-white border-0 transition-all duration-300 ease-motion hover:scale-[1.02] ${
                    isSearchFocused ? "scale-[1.02] shadow-glow ring-4 ring-white/30" : ""
                  }`}
                />
              </div>
            </div>

            <div className="flex flex-wrap gap-3 justify-center animate-slide-up delay-400">
              {["Passport", "Driver's License", "NCRA", "Business Registration"].map((item) => (
                <button
                  key={item}
                  className="px-5 py-2.5 bg-white/20 hover:bg-white/30 backdrop-blur-sm text-white rounded-full text-sm font-medium transition-all duration-300 ease-motion hover:scale-105 active:scale-95 border border-white/30"
                >
                  {item}
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      <main className="flex-1">
        <section className="observe-section px-4 py-16 md:py-20 bg-slate-50 opacity-0 translate-y-8 transition-all duration-700 ease-motion">
          <div className="max-w-6xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-extrabold text-center mb-8 text-[#006C70] text-balance">
              Most Requested Services
            </h2>

            <div className="relative group">
              <button
                onClick={() => scrollCarousel("left")}
                className="hidden md:flex absolute left-0 top-1/2 -translate-y-1/2 -translate-x-4 z-10 p-3 bg-white rounded-full shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-110 opacity-0 group-hover:opacity-100"
                aria-label="Scroll left"
              >
                <ChevronLeft className="h-6 w-6 text-[#006C70]" />
              </button>

              <div
                ref={carouselRef}
                className="flex gap-4 overflow-x-auto scrollbar-hide scroll-smooth snap-x snap-mandatory pb-4"
              >
                {[
                  { icon: FileText, title: "Passport Services", color: "#006C70" },
                  { icon: CreditCard, title: "National ID (NCRA)", color: "#009879" },
                  { icon: Car, title: "Driver's License", color: "#006C70" },
                  { icon: Building2, title: "Business Registration", color: "#E6B325" },
                  { icon: Calculator, title: "Tax ID (NRA)", color: "#009879" },
                  { icon: GraduationCap, title: "School Services", color: "#006C70" },
                  { icon: DollarSign, title: "Land Registry", color: "#E6B325" },
                  { icon: FileCheck, title: "Marriage Certificate", color: "#009879" },
                ].map((service, i) => (
                  <Card
                    key={i}
                    className="group min-w-[260px] hover:shadow-lift hover:scale-[1.03] transition-all duration-300 ease-motion cursor-pointer rounded-xl border-2 border-transparent hover:border-[#006C70]/20 snap-start bg-white"
                  >
                    <CardContent className="p-6 flex flex-col items-center text-center">
                      <div
                        className="p-4 rounded-xl mb-4 group-hover:rotate-3 transition-all duration-300 ease-motion shadow-md"
                        style={{ backgroundColor: service.color }}
                      >
                        <service.icon className="h-8 w-8 text-white" />
                      </div>
                      <h3 className="font-extrabold text-base text-balance">{service.title}</h3>
                    </CardContent>
                  </Card>
                ))}
              </div>

              <button
                onClick={() => scrollCarousel("right")}
                className="hidden md:flex absolute right-0 top-1/2 -translate-y-1/2 translate-x-4 z-10 p-3 bg-white rounded-full shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-110 opacity-0 group-hover:opacity-100"
                aria-label="Scroll right"
              >
                <ChevronRight className="h-6 w-6 text-[#006C70]" />
              </button>
            </div>
          </div>
        </section>

        <section className="observe-section px-4 py-16 md:py-20 opacity-0 translate-y-8 transition-all duration-700 ease-motion">
          <div className="max-w-6xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-extrabold text-center mb-12 text-[#006C70] text-balance">
              Top Government Services
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {[
                {
                  icon: FileText,
                  title: "Passport Services",
                  desc: "Apply, renew, or track your passport application",
                  color: "#006C70",
                },
                {
                  icon: CreditCard,
                  title: "NCRA / Birth Certificate",
                  desc: "Register births and obtain official certificates",
                  color: "#009879",
                },
                { icon: Car, title: "Driver's License", desc: "New license application or renewal", color: "#006C70" },
                {
                  icon: Building2,
                  title: "Business Registration",
                  desc: "Register and formalize your business entity",
                  color: "#E6B325",
                },
                {
                  icon: Calculator,
                  title: "Taxpayer ID (NRA)",
                  desc: "Get your tax identification number",
                  color: "#009879",
                },
                {
                  icon: GraduationCap,
                  title: "School/College Services",
                  desc: "Transcripts and educational certifications",
                  color: "#006C70",
                },
              ].map((service, i) => (
                <Card
                  key={i}
                  className="group hover:shadow-lift hover:scale-[1.03] transition-all duration-300 ease-motion cursor-pointer rounded-xl border-2 border-transparent hover:border-[#006C70]/20 overflow-hidden active:scale-[0.98] bg-white"
                >
                  <CardContent className="p-6 relative">
                    <div
                      className="absolute inset-0 african-pattern pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                      style={{ color: service.color }}
                    />
                    <div className="relative">
                      <div className="flex items-center justify-between mb-4">
                        <div
                          className="p-4 rounded-xl group-hover:rotate-3 transition-all duration-300 ease-motion shadow-md"
                          style={{ backgroundColor: service.color }}
                        >
                          <service.icon className="h-8 w-8 text-white" />
                        </div>
                        <CheckCircle2 className="h-5 w-5 text-[#009879]" title="Verified" />
                      </div>
                      <h3 className="font-extrabold text-lg mb-2 text-balance">{service.title}</h3>
                      <p className="text-sm text-slate-600 font-medium">{service.desc}</p>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        <section className="observe-section px-4 py-16 md:py-20 bg-gradient-to-r from-[#E6B325] to-[#d4a020] opacity-0 translate-y-8 transition-all duration-700 ease-motion">
          <div className="max-w-4xl mx-auto">
            <Card className="border-0 bg-white/95 backdrop-blur rounded-2xl shadow-2xl overflow-hidden hover:scale-[1.02] transition-all duration-300">
              <CardContent className="p-8 md:p-12 text-center relative">
                <div className="absolute inset-0 african-pattern text-[#E6B325] pointer-events-none opacity-5" />
                <div className="flex justify-center mb-6">
                  <div className="relative">
                    <div className="absolute inset-0 bg-[#E6B325] rounded-full blur-xl opacity-40 animate-pulse-slow" />
                    <div className="relative bg-gradient-to-br from-[#E6B325] to-[#d4a020] p-5 rounded-full shadow-lg">
                      <ShieldCheck className="h-10 w-10 text-white" />
                    </div>
                  </div>
                </div>
                <h2 className="text-3xl md:text-4xl font-extrabold mb-4 text-[#006C70] text-balance">
                  Avoid Middlemen
                </h2>
                <p className="text-lg text-slate-700 font-medium text-pretty max-w-2xl mx-auto">
                  See Official Fees — Avoid illegal charges and unnecessary intermediaries
                </p>
              </CardContent>
            </Card>
          </div>
        </section>

        <section className="observe-section px-4 py-16 md:py-20 bg-gradient-to-b from-slate-50 to-white dark:from-slate-900 dark:to-slate-950 opacity-0 translate-y-8 transition-all duration-700 ease-motion">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-extrabold mb-3 text-[#006C70] text-balance">
                Verified Information, No Surprises
              </h2>
              <p className="text-lg text-slate-600 dark:text-slate-400 font-medium">
                Everything you need to know before you go
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {[
                { icon: Calculator, title: "Official Fees", desc: "Le 250,000 - Le 500,000", color: "#E6B325" },
                { icon: FileCheck, title: "Required Documents", desc: "ID, Photo, Birth Cert", color: "#009879" },
                { icon: Clock, title: "Processing Time", desc: "3-7 business days", color: "#006C70" },
                { icon: CheckCircle2, title: "Verified", desc: "Updated: Dec 2024", color: "#009879" },
              ].map((item, i) => (
                <Card
                  key={i}
                  className="group hover:shadow-lift transition-all duration-300 ease-motion rounded-xl border-2 border-slate-200 dark:border-slate-800 bg-white"
                >
                  <CardContent className="p-6 text-center">
                    <div
                      className="p-3 rounded-full mb-4 inline-block transition-transform duration-300 group-hover:scale-110"
                      style={{ backgroundColor: `${item.color}20` }}
                    >
                      <item.icon className="h-6 w-6" style={{ color: item.color }} />
                    </div>
                    <h3 className="font-extrabold text-base mb-2">{item.title}</h3>
                    <p className="text-sm font-bold" style={{ color: item.color }}>
                      {item.desc}
                    </p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        <section className="observe-section px-4 py-16 md:py-20 bg-slate-50 opacity-0 translate-y-8 transition-all duration-700 ease-motion">
          <div className="max-w-4xl mx-auto">
            <Card className="rounded-2xl shadow-xl border-2 border-slate-200 overflow-hidden bg-white">
              <CardContent className="p-8 md:p-12 relative">
                <div className="absolute top-0 right-0 w-40 h-40 african-pattern-dots text-[#006C70] pointer-events-none" />
                <div className="flex justify-center mb-6">
                  <div className="relative">
                    <div className="absolute inset-0 bg-[#006C70] rounded-full blur-xl opacity-30 animate-pulse-slow" />
                    <div className="relative bg-gradient-to-br from-[#006C70] to-[#009879] p-4 rounded-full shadow-lg">
                      <Users className="h-10 w-10 text-white" />
                    </div>
                  </div>
                </div>
                <h2 className="text-3xl md:text-4xl font-extrabold mb-4 text-center text-[#006C70] text-balance">
                  Find Your Representative
                </h2>
                <p className="text-slate-600 mb-8 text-center font-medium text-pretty">
                  Locate your MP, Councilor, and their contact information
                </p>

                <div className="space-y-4 max-w-md mx-auto mb-8">
                  <Select>
                    <SelectTrigger className="rounded-xl py-6 border-2 hover:border-[#006C70] transition-all duration-300 ease-motion hover:shadow-md font-medium">
                      <SelectValue placeholder="Select District" />
                    </SelectTrigger>
                    <SelectContent className="animate-dropdown">
                      <SelectItem value="western">Western Area</SelectItem>
                      <SelectItem value="eastern">Eastern Province</SelectItem>
                      <SelectItem value="northern">Northern Province</SelectItem>
                      <SelectItem value="southern">Southern Province</SelectItem>
                    </SelectContent>
                  </Select>

                  <Select>
                    <SelectTrigger className="rounded-xl py-6 border-2 hover:border-[#006C70] transition-all duration-300 ease-motion hover:shadow-md font-medium">
                      <SelectValue placeholder="Select Constituency" />
                    </SelectTrigger>
                    <SelectContent className="animate-dropdown">
                      <SelectItem value="const1">Constituency 001</SelectItem>
                      <SelectItem value="const2">Constituency 002</SelectItem>
                      <SelectItem value="const3">Constituency 003</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="text-center">
                  <Button
                    size="lg"
                    className="group rounded-xl px-10 py-6 bg-gradient-to-r from-[#006C70] to-[#009879] hover:shadow-2xl transition-all duration-300 ease-motion hover:scale-105 active:scale-95 text-white font-extrabold"
                  >
                    Open Full Finder
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>
        </section>

        <section className="observe-section px-4 py-16 md:py-20 opacity-0 translate-y-8 transition-all duration-700 ease-motion">
          <div className="max-w-4xl mx-auto">
            <Card className="rounded-2xl shadow-xl border-2 border-slate-200 dark:border-slate-800 overflow-hidden bg-white">
              <CardContent className="p-8 md:p-12 relative">
                <div className="absolute top-0 right-0 w-40 h-40 african-pattern-dots text-[#006C70] pointer-events-none" />
                <div className="flex justify-center mb-6">
                  <div className="relative">
                    <div className="absolute inset-0 bg-[#006C70] rounded-full blur-xl opacity-30 animate-pulse-slow" />
                    <div className="relative bg-gradient-to-br from-[#006C70] to-[#009879] p-4 rounded-full shadow-lg">
                      <Users className="h-10 w-10 text-white" />
                    </div>
                  </div>
                </div>
                <h2 className="text-3xl md:text-4xl font-extrabold mb-4 text-center text-[#006C70] text-balance">
                  Find Your Representatives
                </h2>
                <p className="text-slate-600 dark:text-slate-400 mb-8 text-center font-medium text-pretty">
                  See your MP, Councilor, and their contact information
                </p>

                <div className="space-y-4 max-w-md mx-auto mb-8">
                  <Select>
                    <SelectTrigger className="rounded-xl py-6 border-2 hover:border-[#006C70] transition-all duration-300 ease-motion hover:shadow-md font-medium">
                      <SelectValue placeholder="Select District" />
                    </SelectTrigger>
                    <SelectContent className="animate-dropdown">
                      <SelectItem value="western">Western Area</SelectItem>
                      <SelectItem value="eastern">Eastern Province</SelectItem>
                      <SelectItem value="northern">Northern Province</SelectItem>
                      <SelectItem value="southern">Southern Province</SelectItem>
                    </SelectContent>
                  </Select>

                  <Select>
                    <SelectTrigger className="rounded-xl py-6 border-2 hover:border-[#006C70] transition-all duration-300 ease-motion hover:shadow-md font-medium">
                      <SelectValue placeholder="Select Chiefdom" />
                    </SelectTrigger>
                    <SelectContent className="animate-dropdown">
                      <SelectItem value="chiefdom1">Chiefdom 1</SelectItem>
                      <SelectItem value="chiefdom2">Chiefdom 2</SelectItem>
                      <SelectItem value="chiefdom3">Chiefdom 3</SelectItem>
                    </SelectContent>
                  </Select>

                  <Select>
                    <SelectTrigger className="rounded-xl py-6 border-2 hover:border-[#006C70] transition-all duration-300 ease-motion hover:shadow-md font-medium">
                      <SelectValue placeholder="Select Constituency" />
                    </SelectTrigger>
                    <SelectContent className="animate-dropdown">
                      <SelectItem value="const1">Constituency 001</SelectItem>
                      <SelectItem value="const2">Constituency 002</SelectItem>
                      <SelectItem value="const3">Constituency 003</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="text-center">
                  <Button
                    size="lg"
                    className="group rounded-xl px-10 py-6 bg-gradient-to-r from-[#006C70] to-[#009879] hover:shadow-2xl transition-all duration-300 ease-motion hover:scale-105 active:scale-95 text-white font-extrabold relative overflow-hidden"
                  >
                    <span className="relative z-10">Show My Representatives</span>
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>
        </section>

        <section className="observe-section px-4 py-16 md:py-20 opacity-0 translate-y-8 transition-all duration-700 ease-motion">
          <div className="max-w-6xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-extrabold text-center mb-4 text-[#006C70] text-balance">
              Locate Approved Government Offices Near You
            </h2>
            <p className="text-center text-slate-600 font-medium mb-12 text-pretty">
              Find official locations for passports, licenses, and more
            </p>

            <Card className="rounded-2xl overflow-hidden shadow-xl border-2 border-slate-200 hover:shadow-2xl transition-all duration-300">
              <CardContent className="p-0 relative">
                <div className="relative h-[400px] md:h-[500px] bg-gradient-to-br from-slate-100 to-slate-200 flex items-center justify-center">
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="text-center">
                      <MapPin className="h-16 w-16 text-[#006C70] mx-auto mb-4 animate-bounce-subtle" />
                      <p className="text-lg font-extrabold text-[#006C70]">Interactive Map Coming Soon</p>
                      <p className="text-sm text-slate-600 font-medium mt-2">View all government office locations</p>
                    </div>
                  </div>

                  <div className="absolute top-20 left-1/4">
                    <div className="relative">
                      <div className="absolute inset-0 bg-[#E6B325] rounded-full blur-lg opacity-40 animate-ping-slow" />
                      <MapPin className="h-8 w-8 text-[#E6B325] relative z-10" />
                    </div>
                  </div>
                  <div className="absolute bottom-32 right-1/3">
                    <div className="relative">
                      <div
                        className="absolute inset-0 bg-[#009879] rounded-full blur-lg opacity-40 animate-ping-slow"
                        style={{ animationDelay: "1s" }}
                      />
                      <MapPin className="h-8 w-8 text-[#009879] relative z-10" />
                    </div>
                  </div>
                  <div className="absolute top-1/2 right-1/4">
                    <div className="relative">
                      <div
                        className="absolute inset-0 bg-[#006C70] rounded-full blur-lg opacity-40 animate-ping-slow"
                        style={{ animationDelay: "2s" }}
                      />
                      <MapPin className="h-8 w-8 text-[#006C70] relative z-10" />
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </section>

        <section className="observe-section px-4 py-16 md:py-20 bg-gradient-to-br from-red-50 to-orange-50 dark:from-red-950/20 dark:to-orange-950/20 opacity-0 translate-y-8 transition-all duration-700 ease-motion">
          <div className="max-w-4xl mx-auto">
            <Card className="border-red-200 dark:border-red-900 bg-white dark:bg-slate-900 rounded-2xl shadow-2xl overflow-hidden">
              <CardContent className="p-8 md:p-12 text-center relative">
                <div className="absolute inset-0 african-pattern text-red-600 pointer-events-none opacity-5" />
                <div className="flex justify-center mb-6">
                  <div className="relative">
                    <div className="absolute inset-0 bg-red-500 rounded-full blur-xl opacity-40 animate-pulse-slow" />
                    <div className="relative bg-gradient-to-br from-red-500 to-orange-600 p-5 rounded-full shadow-lg">
                      <AlertTriangle className="h-10 w-10 text-white" />
                    </div>
                  </div>
                </div>
                <h2 className="text-3xl md:text-4xl font-extrabold mb-4 text-red-700 dark:text-red-400 text-balance">
                  Report a Bribe
                </h2>
                <p className="text-lg text-slate-700 dark:text-slate-300 mb-6 font-medium text-pretty max-w-2xl mx-auto">
                  Your report is anonymous and confidential. Help us fight corruption and protect your fellow citizens.
                </p>
                <Button
                  size="lg"
                  className="rounded-xl px-10 py-6 bg-gradient-to-r from-red-600 to-orange-600 hover:shadow-2xl transition-all duration-300 ease-motion hover:scale-105 active:scale-95 text-white font-extrabold"
                >
                  <ShieldAlert className="mr-2 h-5 w-5" />
                  Submit Anonymous Report
                </Button>
              </CardContent>
            </Card>
          </div>
        </section>

        <section className="observe-section px-4 py-16 md:py-20 bg-slate-50 opacity-0 translate-y-8 transition-all duration-700 ease-motion">
          <div className="max-w-6xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-extrabold text-center mb-12 text-[#006C70] text-balance">
              Download Forms
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {[
                "Passport Application Form",
                "Business Registration Form",
                "Driver's License Renewal",
                "Birth Certificate Request",
                "Tax Registration (NRA)",
                "Land Transfer Form",
              ].map((form, i) => (
                <Card
                  key={i}
                  className="group hover:shadow-lift hover:-translate-y-1 transition-all duration-300 ease-motion cursor-pointer rounded-xl border-2 border-slate-200 hover:border-[#006C70] bg-white"
                >
                  <CardContent className="p-6 flex items-center gap-4">
                    <div className="p-3 bg-[#006C70]/10 rounded-lg group-hover:bg-[#006C70] transition-colors duration-300">
                      <Download className="h-6 w-6 text-[#006C70] group-hover:text-white transition-colors duration-300" />
                    </div>
                    <div className="flex-1">
                      <h3 className="font-extrabold text-sm text-balance">{form}</h3>
                      <p className="text-xs text-slate-500 font-medium">PDF • 2 pages</p>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        <section className="observe-section px-4 py-16 md:py-20 bg-gradient-to-b from-[#006C70] to-[#009879] text-white opacity-0 translate-y-8 transition-all duration-700 ease-motion">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-extrabold mb-4 text-balance">Built for Salone</h2>
              <p className="text-lg text-white/90 font-medium">Works for everyone, everywhere</p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {[
                { icon: Wifi, title: "Offline Mode", desc: "Works without internet (PWA)" },
                { icon: Zap, title: "Lite Mode", desc: "Low data usage" },
                { icon: MessageCircle, title: "WhatsApp Bot", desc: "Get info via WhatsApp" },
                { icon: Mic, title: "Voice in Krio", desc: "Audio instructions available" },
              ].map((feature, i) => (
                <Card
                  key={i}
                  className="group bg-white/10 backdrop-blur-sm border-white/20 hover:bg-white/20 transition-all duration-300 ease-motion rounded-xl hover:scale-105"
                >
                  <CardContent className="p-6 text-center">
                    <div className="p-4 bg-white/20 rounded-full mb-4 inline-block group-hover:scale-110 transition-transform duration-300">
                      <feature.icon className="h-8 w-8 text-white" />
                    </div>
                    <h3 className="font-extrabold text-base mb-2">{feature.title}</h3>
                    <p className="text-sm text-white/80 font-medium">{feature.desc}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  )
}
