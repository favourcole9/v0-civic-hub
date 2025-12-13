"use client"

import { useState, useEffect, useRef } from "react"
import Navbar from "@/components/navbar"
import Footer from "@/components/footer"
import {
  Search,
  Phone,
  Mail,
  MapPin,
  Shield,
  CheckCircle2,
  AlertTriangle,
  X,
  ChevronDown,
  User,
  Briefcase,
  Clock,
  Users,
  FileText,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"

// Mock data for representatives
const mockRepresentatives = [
  {
    id: 1,
    name: "Hon. Aisha Kamara",
    title: "Member of Parliament",
    district: "Western Area Urban",
    constituency: "Constituency 110",
    phone: "+232 76 123 4567",
    email: "a.kamara@parliament.sl",
    address: "Parliament Building, Tower Hill, Freetown",
    bio: "Serving the community since 2018 with a focus on education and healthcare reform.",
    responsibilities: ["Education Committee", "Healthcare Oversight", "Budget Review"],
    officeHours: "Mon-Fri: 9:00 AM - 4:00 PM",
    committees: ["Education Committee", "Public Accounts Committee"],
  },
  {
    id: 2,
    name: "Councillor Mohamed Bangura",
    title: "Ward Councillor",
    district: "Western Area Urban",
    constituency: "Ward 398",
    phone: "+232 77 234 5678",
    email: "m.bangura@fcc.sl",
    address: "Freetown City Council, Wallace Johnson Street",
    bio: "Community advocate dedicated to improving local infrastructure and sanitation services.",
    responsibilities: ["Infrastructure Development", "Waste Management", "Community Relations"],
    officeHours: "Tue-Sat: 10:00 AM - 5:00 PM",
    committees: ["Infrastructure Committee", "Finance Committee"],
  },
  {
    id: 3,
    name: "Hon. Fatmata Sesay",
    title: "Member of Parliament",
    district: "Bo District",
    constituency: "Constituency 14",
    phone: "+232 78 345 6789",
    email: "f.sesay@parliament.sl",
    address: "Parliament Building, Tower Hill, Freetown",
    bio: "Championing women's rights and economic empowerment in rural communities.",
    responsibilities: ["Gender Affairs", "Agriculture Development", "Youth Employment"],
    officeHours: "Mon-Fri: 8:00 AM - 3:00 PM",
    committees: ["Gender Affairs Committee", "Agriculture Committee"],
  },
]

// District and Constituency data
const districtData = {
  "Western Area Urban": ["Constituency 110", "Constituency 111", "Constituency 112", "Ward 398", "Ward 399"],
  "Western Area Rural": ["Constituency 113", "Constituency 114", "Ward 400"],
  "Bo District": ["Constituency 14", "Constituency 15", "Constituency 16"],
  "Kenema District": ["Constituency 17", "Constituency 18"],
  "Makeni District": ["Constituency 19", "Constituency 20"],
}

export default function RepresentativesPage() {
  const [searchQuery, setSearchQuery] = useState("")
  const [selectedDistrict, setSelectedDistrict] = useState("")
  const [selectedConstituency, setSelectedConstituency] = useState("")
  const [filteredReps, setFilteredReps] = useState(mockRepresentatives)
  const [selectedRep, setSelectedRep] = useState<(typeof mockRepresentatives)[0] | null>(null)
  const [showDrawer, setShowDrawer] = useState(false)
  const [showTooltip, setShowTooltip] = useState(false)
  const [sectionsVisible, setSectionsVisible] = useState<{ [key: string]: boolean }>({})
  const [districtOpen, setDistrictOpen] = useState(false)
  const [constituencyOpen, setConstituencyOpen] = useState(false)

  const headerRef = useRef<HTMLDivElement>(null)
  const searchRef = useRef<HTMLDivElement>(null)
  const resultsRef = useRef<HTMLDivElement>(null)
  const calloutRef = useRef<HTMLDivElement>(null)

  // Scroll-triggered animations
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setSectionsVisible((prev) => ({ ...prev, [entry.target.id]: true }))
          }
        })
      },
      { threshold: 0.1 },
    )

    const refs = [headerRef, searchRef, resultsRef, calloutRef]
    refs.forEach((ref) => {
      if (ref.current) observer.observe(ref.current)
    })

    return () => {
      refs.forEach((ref) => {
        if (ref.current) observer.unobserve(ref.current)
      })
    }
  }, [])

  // Filter representatives
  const handleSearch = () => {
    let results = mockRepresentatives

    if (searchQuery.trim()) {
      results = results.filter(
        (rep) =>
          rep.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
          rep.title.toLowerCase().includes(searchQuery.toLowerCase()),
      )
    }

    if (selectedDistrict) {
      results = results.filter((rep) => rep.district === selectedDistrict)
    }

    if (selectedConstituency) {
      results = results.filter((rep) => rep.constituency === selectedConstituency)
    }

    setFilteredReps(results)
  }

  // Open representative profile
  const openProfile = (rep: (typeof mockRepresentatives)[0]) => {
    setSelectedRep(rep)
    setShowDrawer(true)
  }

  // Close drawer
  const closeDrawer = () => {
    setShowDrawer(false)
    setTimeout(() => setSelectedRep(null), 300)
  }

  return (
    <div className="min-h-screen flex flex-col bg-[#f8faf9]">
      <Navbar />

      <main className="flex-1">
        {/* Page Header */}
        <section
          ref={headerRef}
          id="header"
          className={`bg-gradient-to-br from-[#006C70] via-[#009879] to-[#006C70] text-white px-4 py-16 transition-all duration-700 ${
            sectionsVisible.header ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
          }`}
        >
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-4xl md:text-5xl font-extrabold mb-4 text-balance">
              Find Your Government Representative
            </h1>
            <p className="text-lg md:text-xl font-medium text-white/90 mb-6 text-pretty">
              Know who represents you and how to contact them.
            </p>

            {/* Verified badge with tooltip */}
            <div className="inline-flex items-center gap-2 bg-white/20 backdrop-blur-sm px-4 py-2 rounded-full relative">
              <Shield className="h-5 w-5 text-[#E6B325]" />
              <span className="text-sm font-medium">Verified Information</span>
              <button
                onMouseEnter={() => setShowTooltip(true)}
                onMouseLeave={() => setShowTooltip(false)}
                className="text-white/70 hover:text-white transition-colors"
              >
                <CheckCircle2 className="h-4 w-4" />
              </button>

              {showTooltip && (
                <div className="absolute top-full mt-2 left-1/2 -translate-x-1/2 bg-white text-[#006C70] text-sm font-medium px-4 py-2 rounded-lg shadow-lg whitespace-nowrap animate-dropdown z-10">
                  Information sourced from official records
                </div>
              )}
            </div>
          </div>
        </section>

        {/* Search & Filter Section */}
        <section
          ref={searchRef}
          id="search"
          className={`max-w-4xl mx-auto px-4 -mt-8 relative z-10 transition-all duration-700 delay-200 ${
            sectionsVisible.search ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
          }`}
        >
          <Card className="shadow-glow border-0">
            <CardContent className="p-6 md:p-8">
              {/* Search bar */}
              <div className="mb-6">
                <div className="relative group">
                  <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-[#006C70]/60 group-focus-within:text-[#006C70] transition-colors" />
                  <input
                    type="text"
                    placeholder="Search by name or title (e.g., John Doe, MP)"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="w-full pl-12 pr-4 py-4 rounded-xl border-2 border-slate-200 focus:border-[#006C70] focus:ring-4 focus:ring-[#006C70]/20 focus:scale-[1.01] outline-none transition-all duration-300 font-medium text-[#1a1a1a]"
                  />
                </div>
              </div>

              {/* Filter dropdowns */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
                {/* District dropdown */}
                <div className="relative">
                  <button
                    onClick={() => {
                      setDistrictOpen(!districtOpen)
                      setConstituencyOpen(false)
                    }}
                    className="w-full px-4 py-3 rounded-xl border-2 border-slate-200 hover:border-[#006C70]/50 focus:border-[#006C70] focus:ring-4 focus:ring-[#006C70]/20 outline-none transition-all duration-300 font-medium text-left flex items-center justify-between bg-white"
                  >
                    <span className={selectedDistrict ? "text-[#1a1a1a]" : "text-slate-400"}>
                      {selectedDistrict || "Select District"}
                    </span>
                    <ChevronDown
                      className={`h-5 w-5 text-[#006C70] transition-transform duration-300 ${districtOpen ? "rotate-180" : ""}`}
                    />
                  </button>

                  {districtOpen && (
                    <div className="absolute top-full mt-2 w-full bg-white border-2 border-slate-200 rounded-xl shadow-lift z-20 max-h-60 overflow-y-auto animate-dropdown">
                      {Object.keys(districtData).map((district) => (
                        <button
                          key={district}
                          onClick={() => {
                            setSelectedDistrict(district)
                            setSelectedConstituency("")
                            setDistrictOpen(false)
                          }}
                          className="w-full px-4 py-3 text-left hover:bg-[#006C70]/10 transition-colors font-medium text-[#1a1a1a]"
                        >
                          {district}
                        </button>
                      ))}
                    </div>
                  )}
                </div>

                {/* Constituency dropdown */}
                <div className="relative">
                  <button
                    onClick={() => {
                      if (selectedDistrict) {
                        setConstituencyOpen(!constituencyOpen)
                        setDistrictOpen(false)
                      }
                    }}
                    disabled={!selectedDistrict}
                    className="w-full px-4 py-3 rounded-xl border-2 border-slate-200 hover:border-[#006C70]/50 focus:border-[#006C70] focus:ring-4 focus:ring-[#006C70]/20 outline-none transition-all duration-300 font-medium text-left flex items-center justify-between bg-white disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    <span className={selectedConstituency ? "text-[#1a1a1a]" : "text-slate-400"}>
                      {selectedConstituency || "Select Constituency / Ward"}
                    </span>
                    <ChevronDown
                      className={`h-5 w-5 text-[#006C70] transition-transform duration-300 ${constituencyOpen ? "rotate-180" : ""}`}
                    />
                  </button>

                  {constituencyOpen && selectedDistrict && (
                    <div className="absolute top-full mt-2 w-full bg-white border-2 border-slate-200 rounded-xl shadow-lift z-20 max-h-60 overflow-y-auto animate-dropdown">
                      {districtData[selectedDistrict as keyof typeof districtData].map((constituency) => (
                        <button
                          key={constituency}
                          onClick={() => {
                            setSelectedConstituency(constituency)
                            setConstituencyOpen(false)
                          }}
                          className="w-full px-4 py-3 text-left hover:bg-[#006C70]/10 transition-colors font-medium text-[#1a1a1a]"
                        >
                          {constituency}
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              </div>

              {/* Search button */}
              <Button
                onClick={handleSearch}
                className="w-full bg-[#006C70] hover:bg-[#005559] text-white py-6 rounded-xl font-extrabold text-lg shadow-md hover:shadow-lg hover:scale-[1.02] active:scale-[0.98] transition-all duration-300"
              >
                Find Representative
              </Button>
            </CardContent>
          </Card>
        </section>

        {/* Results Display */}
        <section
          ref={resultsRef}
          id="results"
          className={`max-w-6xl mx-auto px-4 py-12 transition-all duration-700 delay-400 ${
            sectionsVisible.results ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
          }`}
        >
          {filteredReps.length > 0 ? (
            <div className="grid grid-cols-1 gap-6">
              {filteredReps.map((rep, index) => (
                <Card
                  key={rep.id}
                  className="overflow-hidden hover:shadow-lift hover:scale-[1.01] transition-all duration-300 border-2 border-slate-100 animate-slide-up"
                  style={{ animationDelay: `${index * 100}ms`, animationFillMode: "backwards" }}
                >
                  <CardContent className="p-6 md:p-8">
                    <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-6">
                      {/* Rep info */}
                      <div className="flex-1">
                        <div className="flex items-start gap-3 mb-3">
                          <div className="bg-[#006C70]/10 p-3 rounded-full">
                            <User className="h-6 w-6 text-[#006C70]" />
                          </div>
                          <div className="flex-1">
                            <h3 className="text-2xl font-extrabold text-[#006C70] mb-1">{rep.name}</h3>
                            <p className="text-base font-medium text-[#009879] mb-2">{rep.title}</p>
                            <div className="flex items-center gap-2 text-sm text-slate-600 font-medium">
                              <MapPin className="h-4 w-4" />
                              <span>
                                {rep.district} • {rep.constituency}
                              </span>
                            </div>
                          </div>
                          <div className="flex items-center gap-1 bg-emerald-50 px-3 py-1 rounded-full">
                            <Shield className="h-4 w-4 text-emerald-600" />
                            <span className="text-xs font-extrabold text-emerald-700">Verified</span>
                          </div>
                        </div>

                        {/* Contact details */}
                        <div className="space-y-2 mb-4">
                          <a
                            href={`tel:${rep.phone}`}
                            className="flex items-center gap-3 text-[#006C70] hover:text-[#E6B325] transition-colors group"
                          >
                            <div className="bg-[#006C70]/10 group-hover:bg-[#E6B325]/10 p-2 rounded-lg transition-colors">
                              <Phone className="h-4 w-4" />
                            </div>
                            <span className="font-medium">{rep.phone}</span>
                          </a>
                          <a
                            href={`mailto:${rep.email}`}
                            className="flex items-center gap-3 text-[#006C70] hover:text-[#E6B325] transition-colors group"
                          >
                            <div className="bg-[#006C70]/10 group-hover:bg-[#E6B325]/10 p-2 rounded-lg transition-colors">
                              <Mail className="h-4 w-4" />
                            </div>
                            <span className="font-medium">{rep.email}</span>
                          </a>
                          <div className="flex items-center gap-3 text-slate-600">
                            <div className="bg-slate-100 p-2 rounded-lg">
                              <MapPin className="h-4 w-4" />
                            </div>
                            <span className="font-medium">{rep.address}</span>
                          </div>
                        </div>

                        {/* View profile button */}
                        <Button
                          onClick={() => openProfile(rep)}
                          className="bg-[#E6B325] hover:bg-[#d4a320] text-white font-extrabold px-6 py-2 rounded-lg hover:scale-105 active:scale-95 transition-all duration-300"
                        >
                          View Full Profile
                        </Button>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          ) : (
            // Empty state
            <Card className="border-2 border-dashed border-slate-300">
              <CardContent className="p-12 text-center">
                <div className="bg-slate-100 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-6">
                  <User className="h-10 w-10 text-slate-400" />
                </div>
                <h3 className="text-2xl font-extrabold text-[#006C70] mb-3">No representative found</h3>
                <p className="text-slate-600 font-medium mb-6 max-w-md mx-auto">
                  No representative found for this location yet. Try adjusting your search criteria or check back later.
                </p>
                <Button
                  onClick={() => {
                    setSearchQuery("")
                    setSelectedDistrict("")
                    setSelectedConstituency("")
                    setFilteredReps(mockRepresentatives)
                  }}
                  className="bg-[#006C70] hover:bg-[#005559] text-white font-extrabold px-6 py-2 rounded-lg"
                >
                  Clear Filters
                </Button>
              </CardContent>
            </Card>
          )}
        </section>

        {/* Accountability Callout */}
        <section
          ref={calloutRef}
          id="callout"
          className={`max-w-4xl mx-auto px-4 py-8 transition-all duration-700 ${
            sectionsVisible.callout ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
          }`}
        >
          <Card className="bg-gradient-to-r from-amber-50 to-orange-50 border-2 border-amber-200 overflow-hidden relative">
            <div className="absolute top-0 right-0 w-32 h-32 african-pattern-dots text-amber-300 pointer-events-none" />
            <CardContent className="p-6 md:p-8 relative z-10">
              <div className="flex items-start gap-4">
                <div className="bg-amber-100 p-3 rounded-full flex-shrink-0">
                  <AlertTriangle className="h-6 w-6 text-amber-600" />
                </div>
                <div className="flex-1">
                  <h3 className="text-xl font-extrabold text-[#006C70] mb-2">
                    Can't reach your representative or asked for illegal fees?
                  </h3>
                  <p className="text-slate-700 font-medium mb-4">
                    Report any issues with transparency or misconduct. Your feedback helps improve accountability.
                  </p>
                  <Button className="bg-[#006C70] hover:bg-[#005559] text-white font-extrabold px-6 py-2 rounded-lg hover:scale-105 active:scale-95 transition-all duration-300">
                    Report an Issue
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        </section>
      </main>

      {/* Profile Drawer/Modal */}
      {showDrawer && selectedRep && (
        <>
          {/* Overlay */}
          <div className="fixed inset-0 bg-black/50 z-40 animate-in fade-in duration-300" onClick={closeDrawer} />

          {/* Drawer */}
          <div
            className={`fixed inset-x-0 bottom-0 md:right-0 md:left-auto md:top-0 md:w-[500px] bg-white z-50 shadow-2xl overflow-y-auto transition-all duration-300 ease-out ${
              showDrawer ? "translate-y-0 md:translate-x-0" : "translate-y-full md:translate-y-0 md:translate-x-full"
            }`}
            style={{
              maxHeight: "90vh",
              borderTopLeftRadius: "24px",
              borderTopRightRadius: "24px",
            }}
          >
            {/* Header */}
            <div className="sticky top-0 bg-gradient-to-br from-[#006C70] to-[#009879] text-white p-6 z-10">
              <button
                onClick={closeDrawer}
                className="absolute top-4 right-4 p-2 hover:bg-white/20 rounded-full transition-colors"
              >
                <X className="h-6 w-6" />
              </button>
              <div className="flex items-start gap-4 pr-12">
                <div className="bg-white/20 p-3 rounded-full">
                  <User className="h-8 w-8" />
                </div>
                <div>
                  <h2 className="text-2xl font-extrabold mb-1">{selectedRep.name}</h2>
                  <p className="text-white/90 font-medium">{selectedRep.title}</p>
                </div>
              </div>
            </div>

            {/* Content */}
            <div className="p-6 space-y-6">
              {/* Bio */}
              <div>
                <div className="flex items-center gap-2 mb-3">
                  <FileText className="h-5 w-5 text-[#006C70]" />
                  <h3 className="text-lg font-extrabold text-[#006C70]">Biography</h3>
                </div>
                <p className="text-slate-700 font-medium leading-relaxed">{selectedRep.bio}</p>
              </div>

              {/* Responsibilities */}
              <div>
                <div className="flex items-center gap-2 mb-3">
                  <Briefcase className="h-5 w-5 text-[#006C70]" />
                  <h3 className="text-lg font-extrabold text-[#006C70]">Responsibilities</h3>
                </div>
                <ul className="space-y-2">
                  {selectedRep.responsibilities.map((resp, index) => (
                    <li key={index} className="flex items-start gap-2">
                      <CheckCircle2 className="h-5 w-5 text-emerald-600 flex-shrink-0 mt-0.5" />
                      <span className="text-slate-700 font-medium">{resp}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Office Hours */}
              <div>
                <div className="flex items-center gap-2 mb-3">
                  <Clock className="h-5 w-5 text-[#006C70]" />
                  <h3 className="text-lg font-extrabold text-[#006C70]">Office Hours</h3>
                </div>
                <p className="text-slate-700 font-medium">{selectedRep.officeHours}</p>
              </div>

              {/* Committee Memberships */}
              <div>
                <div className="flex items-center gap-2 mb-3">
                  <Users className="h-5 w-5 text-[#006C70]" />
                  <h3 className="text-lg font-extrabold text-[#006C70]">Committee Memberships</h3>
                </div>
                <div className="flex flex-wrap gap-2">
                  {selectedRep.committees.map((committee, index) => (
                    <span
                      key={index}
                      className="bg-[#006C70]/10 text-[#006C70] px-3 py-1 rounded-full text-sm font-extrabold"
                    >
                      {committee}
                    </span>
                  ))}
                </div>
              </div>

              {/* Report button */}
              <div className="pt-4 border-t border-slate-200">
                <Button className="w-full bg-amber-500 hover:bg-amber-600 text-white font-extrabold py-3 rounded-lg hover:scale-[1.02] active:scale-[0.98] transition-all duration-300">
                  <AlertTriangle className="h-5 w-5 mr-2" />
                  Report an Issue or Misconduct
                </Button>
              </div>
            </div>
          </div>
        </>
      )}

      <Footer />
    </div>
  )
}
