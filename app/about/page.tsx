"use client"

import { useEffect, useRef } from "react"
import Navbar from "@/components/navbar"
import Footer from "@/components/footer"
import {
  Search,
  FileText,
  Users,
  Shield,
  MapPin,
  AlertTriangle,
  Smartphone,
  Globe,
  Wifi,
  MessageSquare,
  Mic,
  CheckCircle,
  Clock,
  Database,
  ArrowRight,
  Sparkles,
  Target,
} from "lucide-react"

export default function AboutPage() {
  const observerRef = useRef<IntersectionObserver | null>(null)

  useEffect(() => {
    observerRef.current = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("animate-in")
          }
        })
      },
      { threshold: 0.1, rootMargin: "0px 0px -100px 0px" },
    )

    const sections = document.querySelectorAll(".fade-in-section")
    sections.forEach((section) => observerRef.current?.observe(section))

    return () => observerRef.current?.disconnect()
  }, [])

  return (
    <div className="min-h-screen bg-white">
      <Navbar />

      {/* Hero / Mission Statement */}
      <section className="relative overflow-hidden bg-gradient-to-br from-[#006C70] via-[#003845] to-[#006C70] pt-20 pb-24 md:pt-32 md:pb-40 animate-gradient-slow">
        <div className="absolute inset-0 african-pattern text-[#E6B325] pointer-events-none" />
        <div className="max-w-4xl mx-auto px-4 text-center relative z-10">
          <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-md border border-white/20 rounded-full px-4 py-2 mb-6 animate-fade-in">
            <Sparkles className="h-4 w-4 text-[#E6B325]" />
            <span className="text-sm font-medium text-white">Our Mission</span>
          </div>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-white mb-6 text-balance animate-fade-in delay-200">
            Making Government Information Clear, Accessible, and Accountable
          </h1>
          <p className="text-lg md:text-xl font-medium text-white/90 max-w-3xl mx-auto mb-8 text-pretty animate-fade-in delay-400">
            CivicAccess is a unified digital portal that helps citizens access verified government services and know who
            represents them.
          </p>
        </div>
      </section>

      {/* The Problem */}
      <section className="py-16 md:py-24 px-4 bg-white fade-in-section opacity-0 transition-all duration-700">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-extrabold text-[#006C70] mb-4 text-balance">The Challenge</h2>
            <div className="w-20 h-1 bg-[#E6B325] mx-auto rounded-full" />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-slate-50 rounded-2xl p-8 border border-slate-200 hover:shadow-lift hover:scale-105 transition-all duration-300 group">
              <div className="bg-[#006C70]/10 rounded-xl p-4 w-fit mb-4 group-hover:bg-[#006C70]/20 transition-colors">
                <MapPin className="h-8 w-8 text-[#006C70] group-hover:rotate-12 transition-transform duration-300" />
              </div>
              <h3 className="text-xl font-extrabold text-[#006C70] mb-3">Fragmented Information</h3>
              <p className="text-slate-600 font-medium leading-relaxed">
                Government information is scattered across multiple websites, offices, and unofficial sources making it
                hard to find accurate details.
              </p>
            </div>

            <div className="bg-slate-50 rounded-2xl p-8 border border-slate-200 hover:shadow-lift hover:scale-105 transition-all duration-300 group">
              <div className="bg-[#006C70]/10 rounded-xl p-4 w-fit mb-4 group-hover:bg-[#006C70]/20 transition-colors">
                <FileText className="h-8 w-8 text-[#006C70] group-hover:rotate-12 transition-transform duration-300" />
              </div>
              <h3 className="text-xl font-extrabold text-[#006C70] mb-3">Costly Physical Trips</h3>
              <p className="text-slate-600 font-medium leading-relaxed">
                Citizens travel long distances and wait in queues just to get basic information about services, fees,
                and requirements.
              </p>
            </div>

            <div className="bg-slate-50 rounded-2xl p-8 border border-slate-200 hover:shadow-lift hover:scale-105 transition-all duration-300 group">
              <div className="bg-[#006C70]/10 rounded-xl p-4 w-fit mb-4 group-hover:bg-[#006C70]/20 transition-colors">
                <AlertTriangle className="h-8 w-8 text-[#006C70] group-hover:rotate-12 transition-transform duration-300" />
              </div>
              <h3 className="text-xl font-extrabold text-[#006C70] mb-3">Middlemen Exploitation</h3>
              <p className="text-slate-600 font-medium leading-relaxed">
                Brokers and middlemen charge illegal fees by exploiting information gaps, making public services
                unnecessarily expensive.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Our Solution */}
      <section className="py-16 md:py-24 px-4 bg-gradient-to-br from-[#E6B325]/5 via-white to-[#009879]/5 fade-in-section opacity-0 transition-all duration-700">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-extrabold text-[#006C70] mb-4 text-balance">
              The CivicAccess Solution
            </h2>
            <p className="text-lg font-medium text-slate-600 max-w-2xl mx-auto text-pretty">
              One unified platform that puts verified government information at your fingertips
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
            <div className="bg-white rounded-2xl p-6 border-2 border-[#006C70]/20 hover:border-[#006C70] hover:shadow-lift transition-all duration-300">
              <div className="flex items-start gap-4">
                <div className="bg-[#006C70] rounded-xl p-3">
                  <Search className="h-6 w-6 text-white" />
                </div>
                <div>
                  <h3 className="text-xl font-extrabold text-[#006C70] mb-2">Unified Service Directory</h3>
                  <p className="text-slate-600 font-medium leading-relaxed">
                    Search and discover all government services in one place with official fees and requirements.
                  </p>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-2xl p-6 border-2 border-[#006C70]/20 hover:border-[#006C70] hover:shadow-lift transition-all duration-300">
              <div className="flex items-start gap-4">
                <div className="bg-[#009879] rounded-xl p-3">
                  <Users className="h-6 w-6 text-white" />
                </div>
                <div>
                  <h3 className="text-xl font-extrabold text-[#006C70] mb-2">Representative Finder</h3>
                  <p className="text-slate-600 font-medium leading-relaxed">
                    Know who represents you at every level of government with direct contact information.
                  </p>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-2xl p-6 border-2 border-[#006C70]/20 hover:border-[#006C70] hover:shadow-lift transition-all duration-300">
              <div className="flex items-start gap-4">
                <div className="bg-[#E6B325] rounded-xl p-3">
                  <Shield className="h-6 w-6 text-white" />
                </div>
                <div>
                  <h3 className="text-xl font-extrabold text-[#006C70] mb-2">Official Fees & Requirements</h3>
                  <p className="text-slate-600 font-medium leading-relaxed">
                    See verified pricing and documentation needed before visiting any government office.
                  </p>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-2xl p-6 border-2 border-[#006C70]/20 hover:border-[#006C70] hover:shadow-lift transition-all duration-300">
              <div className="flex items-start gap-4">
                <div className="bg-[#006C70] rounded-xl p-3">
                  <FileText className="h-6 w-6 text-white" />
                </div>
                <div>
                  <h3 className="text-xl font-extrabold text-[#006C70] mb-2">Free Document Access</h3>
                  <p className="text-slate-600 font-medium leading-relaxed">
                    Download official government forms directly without paying unnecessary middlemen fees.
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-gradient-to-r from-[#006C70] to-[#009879] rounded-2xl p-8 text-center relative overflow-hidden">
            <div className="absolute inset-0 african-pattern-dots text-white pointer-events-none" />
            <p className="text-2xl md:text-3xl font-extrabold text-white relative z-10 text-balance">
              One-Stop Shop for Civic Information
            </p>
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-16 md:py-24 px-4 bg-white fade-in-section opacity-0 transition-all duration-700">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-extrabold text-[#006C70] mb-4 text-balance">How It Works</h2>
            <p className="text-lg font-medium text-slate-600 max-w-2xl mx-auto text-pretty">
              Access government services in four simple steps
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              {
                step: "1",
                title: "Search a Service",
                description: "Type what you need in the search bar or browse by category",
                icon: Search,
              },
              {
                step: "2",
                title: "View Requirements",
                description: "See official fees, documents needed, and processing times",
                icon: FileText,
              },
              {
                step: "3",
                title: "Download Forms",
                description: "Get official documents directly from our verified repository",
                icon: FileText,
              },
              {
                step: "4",
                title: "Find Your Rep",
                description: "Know who represents you and how to contact them",
                icon: Users,
              },
            ].map((item, index) => (
              <div
                key={index}
                className="bg-gradient-to-br from-slate-50 to-white rounded-2xl p-6 border border-slate-200 hover:shadow-lift hover:scale-105 transition-all duration-300 group relative"
              >
                <div className="absolute -top-3 -left-3 bg-[#E6B325] text-white rounded-full w-10 h-10 flex items-center justify-center font-extrabold text-lg shadow-lg">
                  {item.step}
                </div>
                <div className="bg-[#006C70]/10 rounded-xl p-3 w-fit mb-4 mt-2 group-hover:bg-[#006C70]/20 transition-colors">
                  <item.icon className="h-6 w-6 text-[#006C70] group-hover:scale-110 transition-transform" />
                </div>
                <h3 className="text-lg font-extrabold text-[#006C70] mb-2">{item.title}</h3>
                <p className="text-slate-600 font-medium text-sm leading-relaxed">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Trust & Verification */}
      <section className="py-16 md:py-24 px-4 bg-gradient-to-br from-[#006C70]/5 to-[#009879]/5 fade-in-section opacity-0 transition-all duration-700">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-extrabold text-[#006C70] mb-4 text-balance">
              Trust & Verification
            </h2>
            <p className="text-lg font-medium text-slate-600 max-w-2xl mx-auto text-pretty">
              Every piece of information on CivicAccess is verified and sourced from official records
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-white rounded-2xl p-8 border-2 border-[#009879]/20 text-center hover:border-[#009879] hover:shadow-lift transition-all duration-300 group">
              <div className="bg-[#009879]/10 rounded-full p-4 w-fit mx-auto mb-4 group-hover:bg-[#009879]/20 transition-colors">
                <CheckCircle className="h-10 w-10 text-[#009879] group-hover:scale-110 transition-transform" />
              </div>
              <h3 className="text-xl font-extrabold text-[#006C70] mb-2">Verified Information</h3>
              <p className="text-slate-600 font-medium leading-relaxed">
                All services, fees, and requirements are verified with official government sources.
              </p>
            </div>

            <div className="bg-white rounded-2xl p-8 border-2 border-[#E6B325]/20 text-center hover:border-[#E6B325] hover:shadow-lift transition-all duration-300 group">
              <div className="bg-[#E6B325]/10 rounded-full p-4 w-fit mx-auto mb-4 group-hover:bg-[#E6B325]/20 transition-colors">
                <Clock className="h-10 w-10 text-[#E6B325] group-hover:scale-110 transition-transform" />
              </div>
              <h3 className="text-xl font-extrabold text-[#006C70] mb-2">Last Updated</h3>
              <p className="text-slate-600 font-medium leading-relaxed">
                Timestamps on every service show when information was last reviewed and verified.
              </p>
            </div>

            <div className="bg-white rounded-2xl p-8 border-2 border-[#006C70]/20 text-center hover:border-[#006C70] hover:shadow-lift transition-all duration-300 group">
              <div className="bg-[#006C70]/10 rounded-full p-4 w-fit mx-auto mb-4 group-hover:bg-[#006C70]/20 transition-colors">
                <Database className="h-10 w-10 text-[#006C70] group-hover:scale-110 transition-transform" />
              </div>
              <h3 className="text-xl font-extrabold text-[#006C70] mb-2">Official Sources</h3>
              <p className="text-slate-600 font-medium leading-relaxed">
                Information is sourced directly from government agencies and official records.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Built for Citizens */}
      <section className="py-16 md:py-24 px-4 bg-white fade-in-section opacity-0 transition-all duration-700">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-extrabold text-[#006C70] mb-4 text-balance">Built for Citizens</h2>
            <p className="text-lg font-medium text-slate-600 max-w-2xl mx-auto text-pretty">
              Designed with accessibility and inclusion at the core
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            <div className="bg-slate-50 rounded-2xl p-6 border border-slate-200 hover:shadow-lift hover:scale-105 transition-all duration-300 group">
              <div className="flex items-center gap-3 mb-3">
                <div className="bg-[#006C70] rounded-lg p-2">
                  <Smartphone className="h-5 w-5 text-white" />
                </div>
                <h3 className="text-lg font-extrabold text-[#006C70]">Mobile-First</h3>
              </div>
              <p className="text-slate-600 font-medium text-sm leading-relaxed">
                Optimized for smartphones to reach citizens wherever they are.
              </p>
            </div>

            <div className="bg-slate-50 rounded-2xl p-6 border border-slate-200 hover:shadow-lift hover:scale-105 transition-all duration-300 group">
              <div className="flex items-center gap-3 mb-3">
                <div className="bg-[#009879] rounded-lg p-2">
                  <Globe className="h-5 w-5 text-white" />
                </div>
                <h3 className="text-lg font-extrabold text-[#006C70]">Low-Data Lite Mode</h3>
              </div>
              <p className="text-slate-600 font-medium text-sm leading-relaxed">
                Uses minimal data to ensure access even in low-bandwidth areas.
              </p>
            </div>

            <div className="bg-slate-50 rounded-2xl p-6 border border-slate-200 hover:shadow-lift hover:scale-105 transition-all duration-300 group">
              <div className="flex items-center gap-3 mb-3">
                <div className="bg-[#E6B325] rounded-lg p-2">
                  <Wifi className="h-5 w-5 text-white" />
                </div>
                <h3 className="text-lg font-extrabold text-[#006C70]">Offline Access</h3>
              </div>
              <p className="text-slate-600 font-medium text-sm leading-relaxed">
                View saved services and documents without an internet connection.
              </p>
            </div>

            <div className="bg-slate-50 rounded-2xl p-6 border border-slate-200 hover:shadow-lift hover:scale-105 transition-all duration-300 group">
              <div className="flex items-center gap-3 mb-3">
                <div className="bg-[#006C70] rounded-lg p-2">
                  <MessageSquare className="h-5 w-5 text-white" />
                </div>
                <h3 className="text-lg font-extrabold text-[#006C70]">WhatsApp Integration</h3>
              </div>
              <p className="text-slate-600 font-medium text-sm leading-relaxed">
                Access services through WhatsApp for familiar user experience.
              </p>
            </div>

            <div className="bg-slate-50 rounded-2xl p-6 border border-slate-200 hover:shadow-lift hover:scale-105 transition-all duration-300 group">
              <div className="flex items-center gap-3 mb-3">
                <div className="bg-[#009879] rounded-lg p-2">
                  <Mic className="h-5 w-5 text-white" />
                </div>
                <h3 className="text-lg font-extrabold text-[#006C70]">Krio Audio Support</h3>
              </div>
              <p className="text-slate-600 font-medium text-sm leading-relaxed">
                Listen to service information in Krio for improved accessibility.
              </p>
            </div>

            <div className="bg-slate-50 rounded-2xl p-6 border border-slate-200 hover:shadow-lift hover:scale-105 transition-all duration-300 group">
              <div className="flex items-center gap-3 mb-3">
                <div className="bg-[#E6B325] rounded-lg p-2">
                  <Shield className="h-5 w-5 text-white" />
                </div>
                <h3 className="text-lg font-extrabold text-[#006C70]">No Login Required</h3>
              </div>
              <p className="text-slate-600 font-medium text-sm leading-relaxed">
                Access most features without creating an account or sharing data.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Vision & Impact */}
      <section className="py-16 md:py-24 px-4 bg-gradient-to-br from-[#006C70] to-[#009879] relative overflow-hidden fade-in-section opacity-0 transition-all duration-700">
        <div className="absolute inset-0 african-pattern text-white pointer-events-none" />
        <div className="max-w-4xl mx-auto text-center relative z-10">
          <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-md border border-white/20 rounded-full px-4 py-2 mb-6">
            <Target className="h-4 w-4 text-[#E6B325]" />
            <span className="text-sm font-medium text-white">Our Vision</span>
          </div>
          <h2 className="text-3xl md:text-4xl font-extrabold text-white mb-6 text-balance">
            A More Transparent and Accountable Sierra Leone
          </h2>
          <p className="text-lg md:text-xl font-medium text-white/90 leading-relaxed mb-8 text-pretty">
            We believe that access to information is a fundamental right. When citizens know their rights, understand
            processes, and can hold representatives accountable, democracy thrives. CivicAccess empowers every Sierra
            Leonean to participate fully in civic life.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-12">
            <div className="bg-white/10 backdrop-blur-md rounded-2xl p-6 border border-white/20">
              <p className="text-4xl font-extrabold text-[#E6B325] mb-2">100%</p>
              <p className="text-white font-medium">Transparency</p>
            </div>
            <div className="bg-white/10 backdrop-blur-md rounded-2xl p-6 border border-white/20">
              <p className="text-4xl font-extrabold text-[#E6B325] mb-2">Zero</p>
              <p className="text-white font-medium">Illegal Fees</p>
            </div>
            <div className="bg-white/10 backdrop-blur-md rounded-2xl p-6 border border-white/20">
              <p className="text-4xl font-extrabold text-[#E6B325] mb-2">All</p>
              <p className="text-white font-medium">Citizens Empowered</p>
            </div>
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-16 md:py-24 px-4 bg-white fade-in-section opacity-0 transition-all duration-700">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-extrabold text-[#006C70] mb-6 text-balance">
            Start Exploring CivicAccess Today
          </h2>
          <p className="text-lg font-medium text-slate-600 mb-8 max-w-2xl mx-auto text-pretty">
            Discover verified government services, find your representatives, and access official documents — all in one
            place.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="/services"
              className="inline-flex items-center gap-2 bg-[#006C70] text-white px-8 py-4 rounded-xl font-extrabold hover:bg-[#005559] hover:scale-105 active:scale-95 transition-all duration-300 shadow-lg hover:shadow-xl"
            >
              Explore Services
              <ArrowRight className="h-5 w-5" />
            </a>
            <a
              href="/representatives"
              className="inline-flex items-center gap-2 bg-white text-[#006C70] border-2 border-[#006C70] px-8 py-4 rounded-xl font-extrabold hover:bg-[#006C70] hover:text-white hover:scale-105 active:scale-95 transition-all duration-300"
            >
              Find Your Representative
              <Users className="h-5 w-5" />
            </a>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  )
}
