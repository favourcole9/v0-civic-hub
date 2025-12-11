"use client"

import { useState, useEffect } from "react"
import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"
import {
  Search,
  FileText,
  CreditCard,
  GraduationCap,
  Heart,
  Scale,
  Building2,
  Users,
  Car,
  Home,
  Briefcase,
  ShieldCheck,
  Clock,
  ChevronDown,
} from "lucide-react"

// Mock services data
const servicesData = [
  {
    id: 1,
    title: "Passport Services",
    category: "Identity",
    icon: FileText,
    summary: "Apply for new passport, renewal, or replacement. Biometric passport available.",
    verified: true,
    lastUpdated: "2025-01-15",
  },
  {
    id: 2,
    title: "National ID (NCRA)",
    category: "Identity",
    icon: CreditCard,
    summary: "Register for National Civil Registration Authority ID card. Required for all citizens.",
    verified: true,
    lastUpdated: "2025-01-10",
  },
  {
    id: 3,
    title: "Driver's License",
    category: "Identity",
    icon: Car,
    summary: "Apply for driving permit, license renewal, or license upgrade.",
    verified: true,
    lastUpdated: "2025-01-12",
  },
  {
    id: 4,
    title: "Business Registration",
    category: "Business",
    icon: Building2,
    summary: "Register your business with the Corporate Affairs Commission.",
    verified: true,
    lastUpdated: "2025-01-08",
  },
  {
    id: 5,
    title: "Tax Registration",
    category: "Business",
    icon: Briefcase,
    summary: "Register for Tax Identification Number (TIN) with the National Revenue Authority.",
    verified: true,
    lastUpdated: "2025-01-05",
  },
  {
    id: 6,
    title: "Trade License",
    category: "Business",
    icon: ShieldCheck,
    summary: "Obtain trade license for commercial activities in Sierra Leone.",
    verified: true,
    lastUpdated: "2024-12-20",
  },
  {
    id: 7,
    title: "Birth Certificate",
    category: "Legal",
    icon: FileText,
    summary: "Register birth and obtain official birth certificate from NCRA.",
    verified: true,
    lastUpdated: "2025-01-14",
  },
  {
    id: 8,
    title: "Marriage Certificate",
    category: "Legal",
    icon: Heart,
    summary: "Register marriage and obtain official marriage certificate.",
    verified: true,
    lastUpdated: "2025-01-11",
  },
  {
    id: 9,
    title: "Land Title Registration",
    category: "Legal",
    icon: Home,
    summary: "Register land ownership and obtain title deed from the Ministry of Lands.",
    verified: true,
    lastUpdated: "2024-12-28",
  },
  {
    id: 10,
    title: "Court Affidavit",
    category: "Legal",
    icon: Scale,
    summary: "Obtain sworn affidavit from the High Court for legal purposes.",
    verified: true,
    lastUpdated: "2025-01-09",
  },
  {
    id: 11,
    title: "School Enrollment",
    category: "Education",
    icon: GraduationCap,
    summary: "Enroll children in primary or secondary school under the Free Quality Education program.",
    verified: true,
    lastUpdated: "2025-01-13",
  },
  {
    id: 12,
    title: "WASSCE Registration",
    category: "Education",
    icon: FileText,
    summary: "Register for West African Senior School Certificate Examination.",
    verified: true,
    lastUpdated: "2024-12-15",
  },
  {
    id: 13,
    title: "Health Insurance",
    category: "Health",
    icon: Heart,
    summary: "Register for National Health Insurance Scheme for subsidized healthcare.",
    verified: true,
    lastUpdated: "2025-01-07",
  },
  {
    id: 14,
    title: "Hospital Records",
    category: "Health",
    icon: FileText,
    summary: "Request medical records from government hospitals and clinics.",
    verified: true,
    lastUpdated: "2024-12-30",
  },
  {
    id: 15,
    title: "Voter Registration",
    category: "Identity",
    icon: Users,
    summary: "Register to vote with the Electoral Commission of Sierra Leone.",
    verified: true,
    lastUpdated: "2024-12-22",
  },
]

const categories = ["All", "Identity", "Business", "Education", "Health", "Legal"]

export default function ServicesPage() {
  const [searchQuery, setSearchQuery] = useState("")
  const [selectedCategory, setSelectedCategory] = useState("All")
  const [sortBy, setSortBy] = useState("Most Requested")
  const [filteredServices, setFilteredServices] = useState(servicesData)
  const [visibleCount, setVisibleCount] = useState(6)
  const [sectionsVisible, setSectionsVisible] = useState({
    header: false,
    search: false,
    grid: false,
  })

  // Scroll-triggered animations
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const id = entry.target.id
            setSectionsVisible((prev) => ({ ...prev, [id]: true }))
          }
        })
      },
      { threshold: 0.1 },
    )

    const sections = ["header", "search", "grid"]
    sections.forEach((id) => {
      const element = document.getElementById(id)
      if (element) observer.observe(element)
    })

    return () => observer.disconnect()
  }, [])

  // Filter and search logic
  useEffect(() => {
    let results = servicesData

    // Filter by category
    if (selectedCategory !== "All") {
      results = results.filter((service) => service.category === selectedCategory)
    }

    // Search by title or summary
    if (searchQuery) {
      results = results.filter(
        (service) =>
          service.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
          service.summary.toLowerCase().includes(searchQuery.toLowerCase()),
      )
    }

    // Sort results
    if (sortBy === "Recently Updated") {
      results = [...results].sort((a, b) => new Date(b.lastUpdated).getTime() - new Date(a.lastUpdated).getTime())
    }

    setFilteredServices(results)
    setVisibleCount(6) // Reset pagination when filters change
  }, [searchQuery, selectedCategory, sortBy])

  const handleLoadMore = () => {
    setVisibleCount((prev) => prev + 6)
  }

  return (
    <div className="min-h-screen flex flex-col bg-[#F8FAF9]">
      <Navbar />

      {/* Page Header */}
      <section
        id="header"
        className={`px-4 py-12 md:py-16 transition-all duration-700 ${
          sectionsVisible.header ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
        }`}
      >
        <div className="max-w-6xl mx-auto text-center">
          <h1 className="text-4xl md:text-5xl font-extrabold text-[#006C70] mb-4 text-balance">
            All Government Services
          </h1>
          <p className="text-lg md:text-xl text-slate-600 font-medium max-w-2xl mx-auto text-pretty">
            Search, filter, and access verified information quickly.
          </p>
        </div>
      </section>

      {/* Search & Filter Bar */}
      <section
        id="search"
        className={`px-4 pb-8 transition-all duration-700 delay-200 ${
          sectionsVisible.search ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
        }`}
      >
        <div className="max-w-6xl mx-auto">
          <div className="bg-white rounded-2xl shadow-lg p-4 md:p-6 border border-slate-200">
            <div className="flex flex-col md:flex-row gap-4">
              {/* Search Input */}
              <div className="flex-1 relative group">
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-slate-400 group-focus-within:text-[#006C70] transition-colors" />
                <input
                  type="text"
                  placeholder="Search services…"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-12 pr-4 py-3 rounded-xl border border-slate-200 focus:border-[#006C70] focus:ring-2 focus:ring-[#006C70]/20 outline-none transition-all font-medium text-slate-700"
                />
              </div>

              {/* Category Filter */}
              <div className="relative">
                <select
                  value={selectedCategory}
                  onChange={(e) => setSelectedCategory(e.target.value)}
                  className="appearance-none w-full md:w-48 px-4 py-3 pr-10 rounded-xl border border-slate-200 focus:border-[#006C70] focus:ring-2 focus:ring-[#006C70]/20 outline-none transition-all font-medium text-slate-700 bg-white cursor-pointer"
                >
                  {categories.map((cat) => (
                    <option key={cat} value={cat}>
                      {cat === "All" ? "All Categories" : cat}
                    </option>
                  ))}
                </select>
                <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 h-5 w-5 text-slate-400 pointer-events-none" />
              </div>

              {/* Sort By */}
              <div className="relative">
                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                  className="appearance-none w-full md:w-48 px-4 py-3 pr-10 rounded-xl border border-slate-200 focus:border-[#006C70] focus:ring-2 focus:ring-[#006C70]/20 outline-none transition-all font-medium text-slate-700 bg-white cursor-pointer"
                >
                  <option>Most Requested</option>
                  <option>Recently Updated</option>
                </select>
                <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 h-5 w-5 text-slate-400 pointer-events-none" />
              </div>
            </div>

            {/* Results count */}
            <div className="mt-4 text-sm font-medium text-slate-600">
              {filteredServices.length} {filteredServices.length === 1 ? "service" : "services"} found
            </div>
          </div>
        </div>
      </section>

      {/* Services Grid */}
      <section
        id="grid"
        className={`px-4 pb-12 transition-all duration-700 delay-400 ${
          sectionsVisible.grid ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
        }`}
      >
        <div className="max-w-6xl mx-auto">
          {filteredServices.length === 0 ? (
            <div className="text-center py-16">
              <div className="w-20 h-20 bg-slate-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Search className="h-10 w-10 text-slate-400" />
              </div>
              <h3 className="text-xl font-extrabold text-slate-700 mb-2">No services found</h3>
              <p className="text-slate-600 font-medium">Try adjusting your search or filters</p>
            </div>
          ) : (
            <>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {filteredServices.slice(0, visibleCount).map((service, index) => {
                  const Icon = service.icon
                  return (
                    <a
                      key={service.id}
                      href={`/services/${service.id}`}
                      className="group bg-white rounded-2xl shadow-md hover:shadow-xl border border-slate-200 p-6 transition-all duration-300 hover:scale-[1.03] hover:-translate-y-1 cursor-pointer relative overflow-hidden"
                      style={{
                        animationDelay: `${index * 100}ms`,
                      }}
                    >
                      {/* African pattern overlay on hover */}
                      <div className="absolute inset-0 african-pattern-dots text-[#006C70] opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />

                      <div className="relative z-10">
                        <div className="flex items-start gap-4 mb-4">
                          <div className="p-3 bg-[#006C70]/10 rounded-xl group-hover:bg-[#006C70] transition-colors duration-300">
                            <Icon className="h-6 w-6 text-[#006C70] group-hover:text-white group-hover:rotate-3 transition-all duration-300" />
                          </div>
                          <div className="flex-1">
                            <div className="flex items-start justify-between gap-2 mb-2">
                              <h3 className="text-xl font-extrabold text-[#006C70] group-hover:text-[#009879] transition-colors">
                                {service.title}
                              </h3>
                              {service.verified && (
                                <div className="flex items-center gap-1 px-2 py-1 bg-[#009879]/10 rounded-full shrink-0">
                                  <ShieldCheck className="h-3 w-3 text-[#009879]" />
                                  <span className="text-xs font-extrabold text-[#009879]">Verified</span>
                                </div>
                              )}
                            </div>
                            <div className="inline-block px-2 py-1 bg-slate-100 rounded-lg text-xs font-medium text-slate-600 mb-3">
                              {service.category}
                            </div>
                          </div>
                        </div>

                        <p className="text-slate-600 font-medium mb-4 text-sm leading-relaxed">{service.summary}</p>

                        <div className="flex items-center gap-2 text-xs text-slate-500 font-medium">
                          <Clock className="h-3 w-3" />
                          <span>Updated {new Date(service.lastUpdated).toLocaleDateString()}</span>
                        </div>
                      </div>
                    </a>
                  )
                })}
              </div>

              {/* Load More Button */}
              {visibleCount < filteredServices.length && (
                <div className="text-center mt-8">
                  <button
                    onClick={handleLoadMore}
                    className="px-8 py-3 bg-[#006C70] text-white font-extrabold rounded-xl hover:bg-[#009879] hover:scale-105 transition-all duration-300 shadow-md hover:shadow-lg"
                  >
                    Load More Services
                  </button>
                </div>
              )}

              {/* Pagination info */}
              <div className="text-center mt-6 text-sm font-medium text-slate-600">
                Showing {Math.min(visibleCount, filteredServices.length)} of {filteredServices.length} services
              </div>
            </>
          )}
        </div>
      </section>

      <Footer />
    </div>
  )
}
