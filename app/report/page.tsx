"use client"

import type React from "react"

import { useState, useEffect, useRef } from "react"
import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"
import { Shield, Lock, AlertTriangle, Upload, X, CheckCircle, Star, Download, Eye, AlertCircle } from "lucide-react"

type ReportType = "bribe" | "feedback"

export default function ReportPage() {
  const [reportType, setReportType] = useState<ReportType>("bribe")
  const [isAnonymous, setIsAnonymous] = useState(true)
  const [submitted, setSubmitted] = useState(false)
  const [referenceId, setReferenceId] = useState("")
  const [rating, setRating] = useState(0)
  const [uploadedFile, setUploadedFile] = useState<File | null>(null)
  const [uploadProgress, setUploadProgress] = useState(0)

  const [formData, setFormData] = useState({
    service: "",
    location: "",
    officialFee: "",
    amountRequested: "",
    description: "",
    agency: "",
    serviceUsed: "",
    comment: "",
  })

  const sectionsRef = useRef<(HTMLElement | null)[]>([])

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("animate-in")
          }
        })
      },
      { threshold: 0.1 },
    )

    sectionsRef.current.forEach((section) => {
      if (section) observer.observe(section)
    })

    return () => observer.disconnect()
  }, [])

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (file) {
      setUploadedFile(file)
      // Simulate upload progress
      let progress = 0
      const interval = setInterval(() => {
        progress += 10
        setUploadProgress(progress)
        if (progress >= 100) {
          clearInterval(interval)
        }
      }, 100)
    }
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    // Generate a reference ID
    const refId = `REF-${Date.now().toString(36).toUpperCase()}`
    setReferenceId(refId)
    setSubmitted(true)
    // Scroll to top
    window.scrollTo({ top: 0, behavior: "smooth" })
  }

  const handleDownloadReference = () => {
    const content = `CivicAccess Report Reference\n\nReference ID: ${referenceId}\nDate: ${new Date().toLocaleDateString()}\nType: ${reportType === "bribe" ? "Bribe/Illegal Fee Report" : "Service Feedback"}\n\nKeep this reference for your records.\nNo personal information is stored with this report.`

    const blob = new Blob([content], { type: "text/plain" })
    const url = URL.createObjectURL(blob)
    const a = document.createElement("a")
    a.href = url
    a.download = `civicaccess-ref-${referenceId}.txt`
    a.click()
  }

  const handleReset = () => {
    setSubmitted(false)
    setFormData({
      service: "",
      location: "",
      officialFee: "",
      amountRequested: "",
      description: "",
      agency: "",
      serviceUsed: "",
      comment: "",
    })
    setRating(0)
    setUploadedFile(null)
    setUploadProgress(0)
  }

  if (submitted) {
    return (
      <>
        <Navbar />
        <main className="min-h-screen bg-[#f8faf9] py-12 px-4">
          <div className="max-w-2xl mx-auto">
            <div className="bg-white rounded-2xl shadow-lift p-8 text-center animate-slide-up">
              <div className="mb-6">
                <div className="inline-flex items-center justify-center w-20 h-20 bg-emerald-100 rounded-full mb-4 animate-bounce-subtle">
                  <CheckCircle className="h-10 w-10 text-emerald-600" />
                </div>
              </div>

              <h1 className="text-3xl font-extrabold text-[#006C70] mb-4">Thank You</h1>
              <p className="text-lg font-medium text-slate-600 mb-8">
                Your report helps protect other citizens. We take every submission seriously.
              </p>

              <div className="bg-teal-50 border-2 border-teal-200 rounded-xl p-6 mb-6">
                <div className="flex items-center justify-center gap-2 mb-3">
                  <Lock className="h-5 w-5 text-[#006C70]" />
                  <h3 className="text-lg font-extrabold text-[#006C70]">Reference ID</h3>
                </div>
                <p className="text-2xl font-extrabold text-[#006C70] mb-4 tracking-wide">{referenceId}</p>
                <p className="text-sm font-medium text-slate-600 mb-4">
                  Save this reference ID for your records. No personal information is stored.
                </p>
                <button
                  onClick={handleDownloadReference}
                  className="inline-flex items-center gap-2 px-6 py-3 bg-[#006C70] text-white rounded-xl font-extrabold hover:bg-[#005559] transition-all duration-300 hover:scale-105 active:scale-95"
                >
                  <Download className="h-5 w-5" />
                  Download Reference
                </button>
              </div>

              <div className="space-y-4 text-left mb-8">
                <div className="flex gap-3">
                  <div className="flex-shrink-0 mt-1">
                    <div className="w-8 h-8 rounded-full bg-emerald-100 flex items-center justify-center">
                      <span className="text-emerald-600 font-extrabold text-sm">1</span>
                    </div>
                  </div>
                  <div>
                    <h4 className="font-extrabold text-[#006C70] mb-1">Report Received</h4>
                    <p className="text-sm font-medium text-slate-600">
                      Your submission has been securely recorded and encrypted.
                    </p>
                  </div>
                </div>

                <div className="flex gap-3">
                  <div className="flex-shrink-0 mt-1">
                    <div className="w-8 h-8 rounded-full bg-emerald-100 flex items-center justify-center">
                      <span className="text-emerald-600 font-extrabold text-sm">2</span>
                    </div>
                  </div>
                  <div>
                    <h4 className="font-extrabold text-[#006C70] mb-1">Under Review</h4>
                    <p className="text-sm font-medium text-slate-600">
                      Our team will review your report within 48 hours.
                    </p>
                  </div>
                </div>

                <div className="flex gap-3">
                  <div className="flex-shrink-0 mt-1">
                    <div className="w-8 h-8 rounded-full bg-emerald-100 flex items-center justify-center">
                      <span className="text-emerald-600 font-extrabold text-sm">3</span>
                    </div>
                  </div>
                  <div>
                    <h4 className="font-extrabold text-[#006C70] mb-1">Action Taken</h4>
                    <p className="text-sm font-medium text-slate-600">
                      Appropriate authorities will be notified for investigation.
                    </p>
                  </div>
                </div>
              </div>

              <button
                onClick={handleReset}
                className="px-8 py-3 bg-slate-100 text-[#006C70] rounded-xl font-extrabold hover:bg-slate-200 transition-all duration-300"
              >
                Submit Another Report
              </button>
            </div>
          </div>
        </main>
        <Footer />
      </>
    )
  }

  return (
    <>
      <Navbar />
      <main className="min-h-screen bg-[#f8faf9] py-12 px-4">
        {/* Page Header */}
        <section
          ref={(el) => {
            sectionsRef.current[0] = el
          }}
          className="max-w-4xl mx-auto mb-12 opacity-0 translate-y-8 transition-all duration-700"
        >
          <div className="text-center mb-8">
            <h1 className="text-4xl md:text-5xl font-extrabold text-[#006C70] mb-4">
              Report an Issue or Give Feedback
            </h1>
            <p className="text-lg font-medium text-slate-600 mb-6">
              Your voice helps improve public services. Reports can be anonymous.
            </p>

            {/* Trust Indicators */}
            <div className="inline-flex flex-wrap items-center justify-center gap-4 bg-teal-50 border border-teal-200 rounded-xl px-6 py-4">
              <div className="flex items-center gap-2">
                <Shield className="h-5 w-5 text-[#006C70]" />
                <span className="text-sm font-extrabold text-[#006C70]">No login required</span>
              </div>
              <div className="hidden sm:block w-px h-5 bg-teal-300" />
              <div className="flex items-center gap-2">
                <Lock className="h-5 w-5 text-[#006C70]" />
                <span className="text-sm font-extrabold text-[#006C70]">Anonymous submission</span>
              </div>
              <div className="hidden sm:block w-px h-5 bg-teal-300" />
              <div className="flex items-center gap-2">
                <Eye className="h-5 w-5 text-[#006C70]" />
                <span className="text-sm font-extrabold text-[#006C70]">Secure</span>
              </div>
            </div>
          </div>
        </section>

        {/* Report Type Selector */}
        <section
          ref={(el) => {
            sectionsRef.current[1] = el
          }}
          className="max-w-4xl mx-auto mb-8 opacity-0 translate-y-8 transition-all duration-700"
        >
          <div className="bg-white rounded-2xl shadow-sm p-2 inline-flex w-full max-w-2xl mx-auto">
            <button
              onClick={() => setReportType("bribe")}
              className={`flex-1 px-6 py-4 rounded-xl font-extrabold transition-all duration-300 ${
                reportType === "bribe"
                  ? "bg-[#006C70] text-white shadow-md scale-105"
                  : "text-[#006C70] hover:bg-teal-50"
              }`}
            >
              <AlertTriangle className="h-5 w-5 inline-block mr-2 mb-1" />
              Report a Bribe / Illegal Fee
            </button>
            <button
              onClick={() => setReportType("feedback")}
              className={`flex-1 px-6 py-4 rounded-xl font-extrabold transition-all duration-300 ${
                reportType === "feedback"
                  ? "bg-[#006C70] text-white shadow-md scale-105"
                  : "text-[#006C70] hover:bg-teal-50"
              }`}
            >
              <Star className="h-5 w-5 inline-block mr-2 mb-1" />
              Service Feedback
            </button>
          </div>
        </section>

        {/* Forms */}
        <section
          ref={(el) => {
            sectionsRef.current[2] = el
          }}
          className="max-w-4xl mx-auto mb-12 opacity-0 translate-y-8 transition-all duration-700"
        >
          <div className="bg-white rounded-2xl shadow-lift p-8">
            <form onSubmit={handleSubmit} className="space-y-6">
              {reportType === "bribe" ? (
                <>
                  {/* Bribe Report Form */}
                  <div>
                    <label className="block text-sm font-extrabold text-[#006C70] mb-2">
                      Service or Agency <span className="text-red-500">*</span>
                    </label>
                    <select
                      required
                      value={formData.service}
                      onChange={(e) => setFormData({ ...formData, service: e.target.value })}
                      className="w-full px-4 py-3 border-2 border-slate-200 rounded-xl font-medium focus:outline-none focus:border-[#006C70] focus:ring-4 focus:ring-[#006C70]/10 transition-all duration-300"
                    >
                      <option value="">Select a service...</option>
                      <option value="passport">Passport Services</option>
                      <option value="ncra">National ID (NCRA)</option>
                      <option value="drivers">Driver's License</option>
                      <option value="business">Business Registration</option>
                      <option value="birth">Birth Certificate</option>
                      <option value="marriage">Marriage Certificate</option>
                      <option value="police">Police Clearance</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-sm font-extrabold text-[#006C70] mb-2">
                      Location (Office Name or Area) <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="e.g., NCRA Office, Freetown"
                      value={formData.location}
                      onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                      className="w-full px-4 py-3 border-2 border-slate-200 rounded-xl font-medium focus:outline-none focus:border-[#006C70] focus:ring-4 focus:ring-[#006C70]/10 transition-all duration-300"
                    />
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-sm font-extrabold text-[#006C70] mb-2">
                        Official Fee <span className="text-red-500">*</span>
                      </label>
                      <input
                        type="text"
                        required
                        placeholder="e.g., Le 50,000"
                        value={formData.officialFee}
                        onChange={(e) => setFormData({ ...formData, officialFee: e.target.value })}
                        className="w-full px-4 py-3 border-2 border-slate-200 rounded-xl font-medium focus:outline-none focus:border-[#006C70] focus:ring-4 focus:ring-[#006C70]/10 transition-all duration-300"
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-extrabold text-[#006C70] mb-2">
                        Amount Requested <span className="text-red-500">*</span>
                      </label>
                      <input
                        type="text"
                        required
                        placeholder="e.g., Le 200,000"
                        value={formData.amountRequested}
                        onChange={(e) => setFormData({ ...formData, amountRequested: e.target.value })}
                        className="w-full px-4 py-3 border-2 border-slate-200 rounded-xl font-medium focus:outline-none focus:border-[#006C70] focus:ring-4 focus:ring-[#006C70]/10 transition-all duration-300"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-extrabold text-[#006C70] mb-2">
                      Description <span className="text-red-500">*</span>
                    </label>
                    <textarea
                      required
                      rows={5}
                      placeholder="Please describe what happened, when, and any other relevant details..."
                      value={formData.description}
                      onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                      className="w-full px-4 py-3 border-2 border-slate-200 rounded-xl font-medium focus:outline-none focus:border-[#006C70] focus:ring-4 focus:ring-[#006C70]/10 transition-all duration-300 resize-none"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-extrabold text-[#006C70] mb-2">
                      Upload Evidence (Optional)
                    </label>
                    <div className="border-2 border-dashed border-slate-300 rounded-xl p-6 text-center hover:border-[#006C70] transition-all duration-300">
                      {!uploadedFile ? (
                        <>
                          <Upload className="h-8 w-8 text-slate-400 mx-auto mb-2" />
                          <p className="text-sm font-medium text-slate-600 mb-2">Click to upload or drag and drop</p>
                          <p className="text-xs text-slate-500">PNG, JPG, or PDF up to 10MB</p>
                          <input
                            type="file"
                            accept="image/*,.pdf"
                            onChange={handleFileUpload}
                            className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                          />
                        </>
                      ) : (
                        <div className="space-y-3">
                          <div className="flex items-center justify-center gap-2">
                            <CheckCircle className="h-5 w-5 text-emerald-600" />
                            <span className="text-sm font-medium text-[#006C70]">{uploadedFile.name}</span>
                            <button
                              type="button"
                              onClick={() => {
                                setUploadedFile(null)
                                setUploadProgress(0)
                              }}
                              className="p-1 hover:bg-slate-100 rounded"
                            >
                              <X className="h-4 w-4 text-slate-400" />
                            </button>
                          </div>
                          {uploadProgress < 100 && (
                            <div className="w-full bg-slate-200 rounded-full h-2 overflow-hidden">
                              <div
                                className="bg-emerald-600 h-full transition-all duration-300"
                                style={{ width: `${uploadProgress}%` }}
                              />
                            </div>
                          )}
                        </div>
                      )}
                    </div>
                  </div>

                  <div className="bg-teal-50 border border-teal-200 rounded-xl p-4">
                    <label className="flex items-start gap-3 cursor-pointer group">
                      <input
                        type="checkbox"
                        checked={isAnonymous}
                        onChange={(e) => setIsAnonymous(e.target.checked)}
                        className="mt-1 w-5 h-5 rounded border-2 border-[#006C70] text-[#006C70] focus:ring-[#006C70] focus:ring-offset-0 cursor-pointer"
                      />
                      <div className="flex-1">
                        <span className="font-extrabold text-[#006C70] block mb-1 group-hover:text-[#009879] transition-colors">
                          Submit Anonymously (Recommended)
                        </span>
                        <span className="text-sm font-medium text-slate-600">
                          Your identity will not be recorded or shared with anyone.
                        </span>
                      </div>
                    </label>
                  </div>
                </>
              ) : (
                <>
                  {/* Service Feedback Form */}
                  <div>
                    <label className="block text-sm font-extrabold text-[#006C70] mb-2">
                      Agency / Office <span className="text-red-500">*</span>
                    </label>
                    <select
                      required
                      value={formData.agency}
                      onChange={(e) => setFormData({ ...formData, agency: e.target.value })}
                      className="w-full px-4 py-3 border-2 border-slate-200 rounded-xl font-medium focus:outline-none focus:border-[#006C70] focus:ring-4 focus:ring-[#006C70]/10 transition-all duration-300"
                    >
                      <option value="">Select an agency...</option>
                      <option value="immigration">Immigration Department</option>
                      <option value="ncra">NCRA</option>
                      <option value="slrsa">SLRSA</option>
                      <option value="oarg">OARG</option>
                      <option value="nra">NRA</option>
                      <option value="councils">Local Councils</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-sm font-extrabold text-[#006C70] mb-2">
                      Service Used <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="e.g., Passport renewal, ID card application"
                      value={formData.serviceUsed}
                      onChange={(e) => setFormData({ ...formData, serviceUsed: e.target.value })}
                      className="w-full px-4 py-3 border-2 border-slate-200 rounded-xl font-medium focus:outline-none focus:border-[#006C70] focus:ring-4 focus:ring-[#006C70]/10 transition-all duration-300"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-extrabold text-[#006C70] mb-2">
                      Your Rating <span className="text-red-500">*</span>
                    </label>
                    <div className="flex gap-2">
                      {[1, 2, 3, 4, 5].map((star) => (
                        <button
                          key={star}
                          type="button"
                          onClick={() => setRating(star)}
                          className="group transition-transform duration-200 hover:scale-110 active:scale-95"
                        >
                          <Star
                            className={`h-10 w-10 transition-colors duration-200 ${
                              star <= rating
                                ? "fill-[#E6B325] text-[#E6B325]"
                                : "text-slate-300 group-hover:text-[#E6B325]"
                            }`}
                          />
                        </button>
                      ))}
                    </div>
                    {rating > 0 && (
                      <p className="text-sm font-medium text-slate-600 mt-2">
                        {rating === 1 && "Very Poor"}
                        {rating === 2 && "Poor"}
                        {rating === 3 && "Average"}
                        {rating === 4 && "Good"}
                        {rating === 5 && "Excellent"}
                      </p>
                    )}
                  </div>

                  <div>
                    <label className="block text-sm font-extrabold text-[#006C70] mb-2">
                      Your Feedback <span className="text-red-500">*</span>
                    </label>
                    <textarea
                      required
                      rows={5}
                      placeholder="Share your experience with this service..."
                      value={formData.comment}
                      onChange={(e) => setFormData({ ...formData, comment: e.target.value })}
                      className="w-full px-4 py-3 border-2 border-slate-200 rounded-xl font-medium focus:outline-none focus:border-[#006C70] focus:ring-4 focus:ring-[#006C70]/10 transition-all duration-300 resize-none"
                    />
                  </div>
                </>
              )}

              <button
                type="submit"
                className="w-full px-8 py-4 bg-[#006C70] text-white rounded-xl font-extrabold text-lg hover:bg-[#005559] transition-all duration-300 hover:scale-[1.02] active:scale-95 shadow-md hover:shadow-lg"
              >
                {reportType === "bribe" ? "Submit Report" : "Submit Feedback"}
              </button>
            </form>
          </div>
        </section>

        {/* User Safety & Transparency Section */}
        <section
          ref={(el) => {
            sectionsRef.current[3] = el
          }}
          className="max-w-4xl mx-auto mb-12 opacity-0 translate-y-8 transition-all duration-700"
        >
          <h2 className="text-2xl font-extrabold text-[#006C70] mb-6 text-center">Your Safety & Transparency</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-white rounded-2xl shadow-sm p-6 hover:shadow-lift transition-all duration-300 hover:scale-105">
              <div className="w-12 h-12 bg-teal-100 rounded-xl flex items-center justify-center mb-4">
                <Shield className="h-6 w-6 text-[#006C70]" />
              </div>
              <h3 className="text-lg font-extrabold text-[#006C70] mb-2">How Reports Are Handled</h3>
              <p className="text-sm font-medium text-slate-600">
                All reports are encrypted and reviewed by our independent team. We coordinate with relevant authorities
                while protecting your identity.
              </p>
            </div>

            <div className="bg-white rounded-2xl shadow-sm p-6 hover:shadow-lift transition-all duration-300 hover:scale-105">
              <div className="w-12 h-12 bg-emerald-100 rounded-xl flex items-center justify-center mb-4">
                <AlertCircle className="h-6 w-6 text-emerald-600" />
              </div>
              <h3 className="text-lg font-extrabold text-[#006C70] mb-2">What Happens Next</h3>
              <p className="text-sm font-medium text-slate-600">
                Your report is assigned a reference ID and forwarded to oversight bodies. You'll receive no direct
                contact unless you opt-in.
              </p>
            </div>

            <div className="bg-white rounded-2xl shadow-sm p-6 hover:shadow-lift transition-all duration-300 hover:scale-105">
              <div className="w-12 h-12 bg-gold-100 rounded-xl flex items-center justify-center mb-4">
                <Lock className="h-6 w-6 text-[#E6B325]" />
              </div>
              <h3 className="text-lg font-extrabold text-[#006C70] mb-2">No Retaliation</h3>
              <p className="text-sm font-medium text-slate-600">
                Anonymous reports cannot be traced back to you. We work with authorities who respect whistleblower
                protection.
              </p>
            </div>
          </div>
        </section>

        {/* Accountability Callout */}
        <section
          ref={(el) => {
            sectionsRef.current[4] = el
          }}
          className="max-w-4xl mx-auto mb-12 opacity-0 translate-y-8 transition-all duration-700"
        >
          <div className="bg-gradient-to-r from-amber-50 to-gold-50 border-2 border-amber-200 rounded-2xl p-8 shadow-sm">
            <div className="flex flex-col md:flex-row items-center gap-6">
              <div className="flex-shrink-0">
                <div className="w-16 h-16 bg-amber-100 rounded-2xl flex items-center justify-center">
                  <AlertTriangle className="h-8 w-8 text-amber-600" />
                </div>
              </div>
              <div className="flex-1 text-center md:text-left">
                <h3 className="text-xl font-extrabold text-[#006C70] mb-2">
                  Can't reach your representative or asked for illegal fees?
                </h3>
                <p className="text-sm font-medium text-slate-600">
                  You have the right to free access to government services. Report any misconduct or illegal
                  charges—your report makes a difference.
                </p>
              </div>
              <button className="px-6 py-3 bg-[#006C70] text-white rounded-xl font-extrabold hover:bg-[#005559] transition-all duration-300 hover:scale-105 active:scale-95 shadow-md whitespace-nowrap">
                Report an Issue
              </button>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  )
}
