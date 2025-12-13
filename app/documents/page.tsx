"use client"

import { useState, useEffect } from "react"
import { Search, FileText, Download, Eye, Shield, Filter, CheckCircle } from "lucide-react"
import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"

type Document = {
  id: string
  name: string
  agency: string
  type: string
  fileType: string
  fileSize: string
  lastUpdated: string
  downloadUrl: string
}

const mockDocuments: Document[] = [
  {
    id: "1",
    name: "Passport Application Form",
    agency: "Immigration",
    type: "Application",
    fileType: "PDF",
    fileSize: "245 KB",
    lastUpdated: "2025-01-15",
    downloadUrl: "/placeholder.pdf",
  },
  {
    id: "2",
    name: "National ID Registration Form",
    agency: "NCRA",
    type: "Registration",
    fileType: "PDF",
    fileSize: "180 KB",
    lastUpdated: "2025-01-10",
    downloadUrl: "/placeholder.pdf",
  },
  {
    id: "3",
    name: "Driver's License Renewal Form",
    agency: "SLRSA",
    type: "Renewal",
    fileType: "PDF",
    fileSize: "320 KB",
    lastUpdated: "2025-01-08",
    downloadUrl: "/placeholder.pdf",
  },
  {
    id: "4",
    name: "Business Registration Application",
    agency: "OARG",
    type: "Registration",
    fileType: "PDF",
    fileSize: "410 KB",
    lastUpdated: "2025-01-12",
    downloadUrl: "/placeholder.pdf",
  },
  {
    id: "5",
    name: "Tax Identification Number (TIN) Form",
    agency: "NRA",
    type: "Application",
    fileType: "PDF",
    fileSize: "195 KB",
    lastUpdated: "2025-01-05",
    downloadUrl: "/placeholder.pdf",
  },
  {
    id: "6",
    name: "Birth Certificate Application",
    agency: "NCRA",
    type: "Application",
    fileType: "PDF",
    fileSize: "220 KB",
    lastUpdated: "2025-01-14",
    downloadUrl: "/placeholder.pdf",
  },
  {
    id: "7",
    name: "Marriage Certificate Application",
    agency: "NCRA",
    type: "Application",
    fileType: "PDF",
    fileSize: "230 KB",
    lastUpdated: "2025-01-09",
    downloadUrl: "/placeholder.pdf",
  },
  {
    id: "8",
    name: "Business License Renewal",
    agency: "Local Councils",
    type: "Renewal",
    fileType: "PDF",
    fileSize: "285 KB",
    lastUpdated: "2025-01-11",
    downloadUrl: "/placeholder.pdf",
  },
  {
    id: "9",
    name: "Land Title Search Request",
    agency: "Land Registry",
    type: "Application",
    fileType: "PDF",
    fileSize: "340 KB",
    lastUpdated: "2025-01-07",
    downloadUrl: "/placeholder.pdf",
  },
]

export default function DocumentsPage() {
  const [searchQuery, setSearchQuery] = useState("")
  const [selectedAgency, setSelectedAgency] = useState("All Agencies")
  const [selectedType, setSelectedType] = useState("All Types")
  const [selectedDocument, setSelectedDocument] = useState<Document | null>(null)
  const [isSearchFocused, setIsSearchFocused] = useState(false)
  const [hasLoaded, setHasLoaded] = useState(false)

  useEffect(() => {
    setHasLoaded(true)
  }, [])

  const agencies = ["All Agencies", "Immigration", "NCRA", "NRA", "OARG", "SLRSA", "Local Councils", "Land Registry"]
  const documentTypes = ["All Types", "Application", "Renewal", "Registration"]

  const filteredDocuments = mockDocuments.filter((doc) => {
    const matchesSearch = doc.name.toLowerCase().includes(searchQuery.toLowerCase())
    const matchesAgency = selectedAgency === "All Agencies" || doc.agency === selectedAgency
    const matchesType = selectedType === "All Types" || doc.type === selectedType
    return matchesSearch && matchesAgency && matchesType
  })

  const handleDownload = (doc: Document) => {
    console.log("[v0] Downloading document:", doc.name)
  }

  const handlePreview = (doc: Document) => {
    setSelectedDocument(doc)
  }

  const closeModal = () => {
    setSelectedDocument(null)
  }

  return (
    <div className="min-h-screen flex flex-col bg-[#f8faf9]">
      <Navbar />

      <main className="flex-1">
        <section
          className={`bg-gradient-to-br from-[#006C70] via-[#009879] to-[#006C70] text-white px-4 py-16 ${hasLoaded ? "animate-fade-in" : "opacity-0"}`}
        >
          <div className="max-w-5xl mx-auto">
            <div className="flex items-start gap-3 mb-4">
              <FileText className="h-10 w-10 text-[#E6B325]" />
              <div className="flex-1">
                <h1 className="text-3xl md:text-5xl font-extrabold mb-2 text-balance">Official Government Documents</h1>
                <p className="text-lg md:text-xl font-medium text-white/90 mb-4 text-pretty">
                  Download verified forms directly — no middlemen, no extra fees.
                </p>
                <div className="inline-flex items-center gap-2 bg-white/20 backdrop-blur-sm px-4 py-2 rounded-full border border-white/30">
                  <CheckCircle className="h-5 w-5 text-[#E6B325]" />
                  <span className="text-sm font-medium">Documents sourced from official agencies</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section
          className={`px-4 py-8 bg-white border-b border-slate-200 ${hasLoaded ? "animate-slide-up delay-200" : "opacity-0"}`}
        >
          <div className="max-w-5xl mx-auto">
            <div className="flex flex-col gap-4">
              <div className="relative flex-1">
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-[#006C70]" />
                <input
                  type="text"
                  placeholder="Search documents… (e.g., Passport Form, Business Registration)"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  onFocus={() => setIsSearchFocused(true)}
                  onBlur={() => setIsSearchFocused(false)}
                  className={`w-full pl-12 pr-4 py-4 bg-slate-50 border-2 rounded-xl font-medium placeholder:text-slate-400 transition-all duration-300 ${
                    isSearchFocused
                      ? "border-[#006C70] shadow-glow scale-[1.01] bg-white"
                      : "border-transparent hover:bg-slate-100"
                  }`}
                />
              </div>

              <div className="flex flex-col sm:flex-row gap-3">
                <div className="flex-1">
                  <select
                    value={selectedAgency}
                    onChange={(e) => setSelectedAgency(e.target.value)}
                    className="w-full px-4 py-3 bg-slate-50 border-2 border-transparent rounded-xl font-medium hover:bg-slate-100 transition-all duration-300 focus:border-[#006C70] focus:shadow-md cursor-pointer"
                  >
                    {agencies.map((agency) => (
                      <option key={agency} value={agency}>
                        {agency}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="flex-1">
                  <select
                    value={selectedType}
                    onChange={(e) => setSelectedType(e.target.value)}
                    className="w-full px-4 py-3 bg-slate-50 border-2 border-transparent rounded-xl font-medium hover:bg-slate-100 transition-all duration-300 focus:border-[#006C70] focus:shadow-md cursor-pointer"
                  >
                    {documentTypes.map((type) => (
                      <option key={type} value={type}>
                        {type}
                      </option>
                    ))}
                  </select>
                </div>

                <button className="px-6 py-3 bg-slate-100 text-[#006C70] font-medium rounded-xl hover:bg-slate-200 transition-all duration-300 flex items-center justify-center gap-2 active:scale-95">
                  <Filter className="h-5 w-5" />
                  <span className="hidden sm:inline">Filter</span>
                </button>
              </div>
            </div>
          </div>
        </section>

        <section
          className={`px-4 py-6 bg-gradient-to-r from-amber-50 to-amber-100 border-y border-amber-200 ${hasLoaded ? "animate-slide-up delay-400" : "opacity-0"}`}
        >
          <div className="max-w-5xl mx-auto flex items-center gap-4">
            <div className="flex-shrink-0 w-12 h-12 bg-amber-500 rounded-full flex items-center justify-center shadow-md">
              <Shield className="h-6 w-6 text-white" />
            </div>
            <div>
              <p className="text-lg font-extrabold text-amber-900">You should never pay for free government forms.</p>
              <p className="text-sm font-medium text-amber-800">
                All official documents are free to download. Report anyone charging for these forms.
              </p>
            </div>
          </div>
        </section>

        <section className="px-4 py-12">
          <div className="max-w-5xl mx-auto">
            {filteredDocuments.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {filteredDocuments.map((doc, index) => (
                  <div
                    key={doc.id}
                    className={`bg-white rounded-2xl border border-slate-200 p-6 hover:shadow-lift hover:border-[#006C70] transition-all duration-300 hover:scale-[1.02] active:scale-[0.98] cursor-pointer ${hasLoaded ? "animate-slide-up" : "opacity-0"}`}
                    style={{ animationDelay: `${400 + index * 100}ms` }}
                  >
                    <div className="flex items-start gap-4">
                      <div className="flex-shrink-0 w-12 h-12 bg-teal-50 rounded-xl flex items-center justify-center">
                        <FileText className="h-6 w-6 text-teal-600" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-start justify-between gap-2 mb-2">
                          <h3 className="text-lg font-extrabold text-slate-900 line-clamp-2">{doc.name}</h3>
                          <CheckCircle className="h-5 w-5 text-[#009879] flex-shrink-0" />
                        </div>
                        <div className="flex flex-wrap items-center gap-2 mb-3">
                          <span className="text-sm font-medium text-slate-600">{doc.agency}</span>
                          <span className="text-slate-400">•</span>
                          <span className="text-sm font-medium text-slate-600">{doc.type}</span>
                        </div>
                        <div className="flex items-center gap-3 mb-4 text-sm font-medium text-slate-500">
                          <span>{doc.fileType}</span>
                          <span>•</span>
                          <span>{doc.fileSize}</span>
                          <span>•</span>
                          <span>Updated {doc.lastUpdated}</span>
                        </div>
                        <div className="flex gap-2">
                          <button
                            onClick={() => handleDownload(doc)}
                            className="flex-1 px-4 py-2.5 bg-[#006C70] text-white font-medium rounded-lg hover:bg-[#005559] transition-all duration-300 flex items-center justify-center gap-2 active:scale-95"
                          >
                            <Download className="h-4 w-4" />
                            Download
                          </button>
                          <button
                            onClick={() => handlePreview(doc)}
                            className="px-4 py-2.5 bg-slate-100 text-[#006C70] font-medium rounded-lg hover:bg-slate-200 transition-all duration-300 flex items-center justify-center gap-2 active:scale-95"
                          >
                            <Eye className="h-4 w-4" />
                            Preview
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="text-center py-16">
                <div className="w-24 h-24 bg-slate-100 rounded-full flex items-center justify-center mx-auto mb-6">
                  <FileText className="h-12 w-12 text-slate-400" />
                </div>
                <h3 className="text-2xl font-extrabold text-slate-900 mb-2">No documents found</h3>
                <p className="text-slate-600 font-medium mb-6 max-w-md mx-auto">
                  We couldn't find any documents matching your search. Try adjusting your filters or search terms.
                </p>
                <button
                  onClick={() => {
                    setSearchQuery("")
                    setSelectedAgency("All Agencies")
                    setSelectedType("All Types")
                  }}
                  className="px-6 py-3 bg-[#006C70] text-white font-medium rounded-lg hover:bg-[#005559] transition-all duration-300 active:scale-95"
                >
                  Clear Filters
                </button>
              </div>
            )}
          </div>
        </section>
      </main>

      {selectedDocument && (
        <div
          className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4 animate-fade-in"
          onClick={closeModal}
        >
          <div
            className="bg-white rounded-2xl shadow-2xl max-w-4xl w-full max-h-[90vh] overflow-hidden animate-slide-up"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="p-6 border-b border-slate-200 flex items-center justify-between">
              <div>
                <h2 className="text-2xl font-extrabold text-slate-900 mb-1">{selectedDocument.name}</h2>
                <p className="text-sm font-medium text-slate-600">
                  {selectedDocument.agency} • {selectedDocument.fileType} • {selectedDocument.fileSize}
                </p>
              </div>
              <button
                onClick={closeModal}
                className="w-10 h-10 rounded-full bg-slate-100 hover:bg-slate-200 flex items-center justify-center transition-all duration-300 active:scale-95"
              >
                ✕
              </button>
            </div>

            <div className="p-6 h-[60vh] bg-slate-50 flex items-center justify-center">
              <div className="text-center">
                <FileText className="h-24 w-24 text-slate-300 mx-auto mb-4" />
                <p className="text-slate-600 font-medium mb-6">PDF preview placeholder</p>
                <p className="text-sm text-slate-500 font-medium">
                  In a real implementation, this would display an embedded PDF viewer
                </p>
              </div>
            </div>

            <div className="p-6 border-t border-slate-200 flex gap-3">
              <button
                onClick={() => handleDownload(selectedDocument)}
                className="flex-1 px-6 py-3 bg-[#006C70] text-white font-medium rounded-lg hover:bg-[#005559] transition-all duration-300 flex items-center justify-center gap-2 active:scale-95"
              >
                <Download className="h-5 w-5" />
                Download
              </button>
              <button
                onClick={closeModal}
                className="px-6 py-3 bg-slate-100 text-slate-700 font-medium rounded-lg hover:bg-slate-200 transition-all duration-300 active:scale-95"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}

      <Footer />
    </div>
  )
}
