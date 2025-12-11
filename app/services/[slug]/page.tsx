"use client"

import { useState, useEffect } from "react"
import { useParams } from "next/navigation"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Textarea } from "@/components/ui/textarea"
import Navbar from "@/components/navbar"
import Footer from "@/components/footer"
import {
  FileText,
  Download,
  MapPin,
  Clock,
  Phone,
  CheckCircle2,
  Star,
  AlertCircle,
  Calculator,
  ExternalLink,
  Calendar,
  Users,
  Shield,
  FileCheck,
  Briefcase,
  Award as IdCard,
  HomeIcon,
  Building2,
  DollarSign,
} from "lucide-react"

// Mock service data
const servicesData: Record<string, any> = {
  "passport-renewal": {
    title: "Passport Renewal",
    description: "Renew your Sierra Leone passport with ease. Follow the official steps and know the exact costs.",
    officialFee: 500000,
    verified: "Dec 2025",
    icon: FileText,
    prerequisites: [
      { name: "Original expired passport", icon: FileText },
      { name: "Two recent passport photos", icon: FileCheck },
      { name: "National ID (NCRA)", icon: IdCard },
      { name: "Birth Certificate (if first passport)", icon: FileCheck },
    ],
    steps: [
      {
        step: 1,
        title: "Collect application form",
        description: "Visit the Immigration Department or download the form online",
        time: "15 mins",
      },
      {
        step: 2,
        title: "Fill out the form",
        description: "Complete all sections accurately with black or blue ink",
        time: "30 mins",
      },
      {
        step: 3,
        title: "Gather required documents",
        description: "Prepare all documents listed in Prerequisites",
        time: "1 hour",
      },
      {
        step: 4,
        title: "Submit at Immigration Office",
        description: "Visit the office during working hours with all documents",
        time: "2 hours",
      },
      { step: 5, title: "Pay official fee", description: "Pay at the cashier and keep receipt", time: "30 mins" },
      { step: 6, title: "Biometric capture", description: "Fingerprints and photo will be taken", time: "20 mins" },
      { step: 7, title: "Collect passport", description: "Return after 4-6 weeks to collect", time: "15 mins" },
    ],
    processingTime: "4-6 weeks",
    bestTime: "Visit early morning (8-10 AM) to avoid queues",
    agency: {
      name: "Sierra Leone Immigration Department",
      address: "Gloucester Street, Freetown, Sierra Leone",
      hours: "Monday - Friday, 8:00 AM - 4:00 PM",
      phone: "+232 76 123 456",
      location: { lat: 8.4657, lng: -13.2317 },
    },
    forms: [
      { name: "Passport Application Form", size: "245 KB" },
      { name: "Consent Form (for minors)", size: "128 KB" },
      { name: "Checklist of Requirements", size: "89 KB" },
    ],
    calculator: {
      options: [
        { label: "Standard Processing (4-6 weeks)", value: 500000 },
        { label: "Express Processing (2-3 weeks)", value: 750000 },
        { label: "Same Day (emergency)", value: 1200000 },
      ],
    },
    rating: 4.2,
    totalReviews: 147,
    relatedServices: [
      { slug: "national-id", title: "National ID (NCRA)", icon: "IdCard" },
      { slug: "birth-certificate", title: "Birth Certificate", icon: "FileCheck" },
      { slug: "drivers-license", title: "Driver's License", icon: "Briefcase" },
    ],
  },
  "national-id": {
    title: "National ID (NCRA)",
    description: "Register for your National Civil Registration Authority (NCRA) ID card. Official process and fees.",
    officialFee: 50000,
    verified: "Dec 2025",
    icon: IdCard,
    prerequisites: [
      { name: "Birth Certificate", icon: FileCheck },
      { name: "Two passport photos", icon: FileCheck },
      { name: "Proof of residence", icon: HomeIcon },
      { name: "Parent's ID (for minors)", icon: Users },
    ],
    steps: [
      {
        step: 1,
        title: "Visit NCRA Registration Center",
        description: "Locate your nearest NCRA office",
        time: "30 mins",
      },
      {
        step: 2,
        title: "Complete registration form",
        description: "Provide accurate personal details",
        time: "20 mins",
      },
      { step: 3, title: "Submit documents", description: "Present all required documents", time: "15 mins" },
      {
        step: 4,
        title: "Biometric enrollment",
        description: "Fingerprints, photo, and signature capture",
        time: "30 mins",
      },
      { step: 5, title: "Pay registration fee", description: "Pay at designated counter", time: "15 mins" },
      { step: 6, title: "Receive acknowledgment slip", description: "Keep this safe for collection", time: "5 mins" },
      { step: 7, title: "Collect ID card", description: "Return after 3-4 weeks", time: "20 mins" },
    ],
    processingTime: "3-4 weeks",
    bestTime: "Visit Tuesday-Thursday mornings for shorter wait times",
    agency: {
      name: "National Civil Registration Authority (NCRA)",
      address: "NCRA Headquarters, Tower Hill, Freetown",
      hours: "Monday - Friday, 8:30 AM - 4:30 PM",
      phone: "+232 76 789 012",
      location: { lat: 8.4882, lng: -13.2299 },
    },
    forms: [
      { name: "NCRA Registration Form", size: "312 KB" },
      { name: "Minor Registration Form", size: "198 KB" },
      { name: "Requirements Checklist", size: "102 KB" },
    ],
    calculator: {
      options: [
        { label: "New Registration", value: 50000 },
        { label: "Replacement (lost/damaged)", value: 75000 },
      ],
    },
    rating: 3.9,
    totalReviews: 203,
    relatedServices: [
      { slug: "passport-renewal", title: "Passport Renewal", icon: "FileText" },
      { slug: "birth-certificate", title: "Birth Certificate", icon: "FileCheck" },
      { slug: "drivers-license", title: "Driver's License", icon: "Briefcase" },
    ],
  },
  "drivers-license": {
    title: "Driver's License",
    description:
      "Apply for or renew your driver's license. Know the official requirements, fees, and processing times.",
    officialFee: 350000,
    verified: "Dec 2025",
    icon: Briefcase,
    prerequisites: [
      { name: "Valid National ID (NCRA)", icon: IdCard },
      { name: "Medical fitness certificate", icon: FileCheck },
      { name: "Two passport photos", icon: FileCheck },
      { name: "Proof of residence", icon: HomeIcon },
    ],
    steps: [
      { step: 1, title: "Attend driving school", description: "Complete certified driving course", time: "4-6 weeks" },
      { step: 2, title: "Pass written test", description: "Theory test at SLRSA office", time: "1 hour" },
      { step: 3, title: "Pass practical driving test", description: "Demonstrate driving skills", time: "45 mins" },
      { step: 4, title: "Submit application", description: "Bring all required documents to SLRSA", time: "30 mins" },
      { step: 5, title: "Pay license fee", description: "Pay at designated counter", time: "20 mins" },
      { step: 6, title: "Capture biometrics", description: "Photo and signature", time: "15 mins" },
      { step: 7, title: "Collect license", description: "Return after 2-3 weeks", time: "10 mins" },
    ],
    processingTime: "2-3 weeks (after passing tests)",
    bestTime: "Visit Wednesday or Thursday mornings",
    agency: {
      name: "Sierra Leone Road Safety Authority (SLRSA)",
      address: "Kissy Road, Freetown, Sierra Leone",
      hours: "Monday - Friday, 8:00 AM - 4:00 PM",
      phone: "+232 76 345 678",
      location: { lat: 8.4725, lng: -13.2134 },
    },
    forms: [
      { name: "Drivers License Application Form", size: "289 KB" },
      { name: "Medical Certificate Form", size: "156 KB" },
      { name: "Approved Driving Schools List", size: "178 KB" },
    ],
    calculator: {
      options: [
        { label: "Class A - Private Car", value: 350000 },
        { label: "Class B - Motorcycle", value: 250000 },
        { label: "Class C - Commercial Vehicle", value: 450000 },
        { label: "License Renewal", value: 200000 },
      ],
    },
    rating: 3.7,
    totalReviews: 189,
    relatedServices: [
      { slug: "national-id", title: "National ID (NCRA)", icon: "IdCard" },
      { slug: "vehicle-registration", title: "Vehicle Registration", icon: "Briefcase" },
      { slug: "passport-renewal", title: "Passport Renewal", icon: "FileText" },
    ],
  },
  "birth-certificate": {
    title: "Birth Certificate",
    description: "Register a birth and obtain an official birth certificate from NCRA.",
    officialFee: 30000,
    verified: "Dec 2025",
    icon: FileCheck,
    prerequisites: [
      { name: "Hospital birth notification", icon: FileCheck },
      { name: "Parents' National IDs", icon: IdCard },
      { name: "Parents' marriage certificate (if married)", icon: FileCheck },
      { name: "Two witnesses with valid IDs", icon: Users },
    ],
    steps: [
      {
        step: 1,
        title: "Visit NCRA office",
        description: "Within 30 days of birth for free registration",
        time: "20 mins",
      },
      {
        step: 2,
        title: "Complete birth registration form",
        description: "Provide accurate child and parent details",
        time: "25 mins",
      },
      { step: 3, title: "Submit supporting documents", description: "Present all required documents", time: "15 mins" },
      { step: 4, title: "Witnesses sign form", description: "Two witnesses verify the information", time: "10 mins" },
      { step: 5, title: "Pay certificate fee", description: "Free within 30 days, Le 30,000 after", time: "10 mins" },
      { step: 6, title: "Collect certificate", description: "Same day or return within 1 week", time: "15 mins" },
    ],
    processingTime: "Same day to 1 week",
    bestTime: "Register within 30 days of birth for free service",
    agency: {
      name: "National Civil Registration Authority (NCRA)",
      address: "NCRA Headquarters, Tower Hill, Freetown",
      hours: "Monday - Friday, 8:30 AM - 4:30 PM",
      phone: "+232 76 789 012",
      location: { lat: 8.4882, lng: -13.2299 },
    },
    forms: [
      { name: "Birth Registration Form", size: "234 KB" },
      { name: "Late Registration Form (after 1 year)", size: "267 KB" },
      { name: "Requirements Checklist", size: "98 KB" },
    ],
    calculator: {
      options: [
        { label: "Within 30 days (FREE)", value: 0 },
        { label: "After 30 days", value: 30000 },
        { label: "Late registration (after 1 year)", value: 50000 },
      ],
    },
    rating: 4.1,
    totalReviews: 312,
    relatedServices: [
      { slug: "national-id", title: "National ID (NCRA)", icon: "IdCard" },
      { slug: "passport-renewal", title: "Passport Services", icon: "FileText" },
    ],
  },
}

const iconMap: Record<string, any> = {
  FileText,
  IdCard,
  Briefcase,
  FileCheck,
  HomeIcon,
  Users,
}

export default function ServiceDetailPage() {
  const params = useParams()
  const slug = params.slug as string
  const service = servicesData[slug]

  const [isVisible, setIsVisible] = useState(false)
  const [selectedOption, setSelectedOption] = useState("")
  const [calculatedTotal, setCalculatedTotal] = useState(0)
  const [rating, setRating] = useState(0)
  const [comment, setComment] = useState("")

  useEffect(() => {
    setIsVisible(true)
  }, [])

  useEffect(() => {
    if (service?.calculator?.options && selectedOption) {
      const option = service.calculator.options.find((opt: any) => opt.label === selectedOption)
      setCalculatedTotal(option?.value || 0)
    }
  }, [selectedOption, service])

  if (!service) {
    return (
      <div className="min-h-screen flex flex-col">
        <Navbar />
        <main className="flex-1 flex items-center justify-center px-4">
          <Card className="max-w-md w-full">
            <CardHeader>
              <CardTitle>Service Not Found</CardTitle>
              <CardDescription>The service you're looking for doesn't exist.</CardDescription>
            </CardHeader>
            <CardContent>
              <Link href="/services">
                <Button className="w-full">Back to Services</Button>
              </Link>
            </CardContent>
          </Card>
        </main>
        <Footer />
      </div>
    )
  }

  const ServiceIcon = service.icon

  return (
    <div className="min-h-screen flex flex-col bg-gradient-to-br from-slate-50 via-white to-emerald-50">
      <Navbar />

      <main className="flex-1">
        {/* Page Header */}
        <section
          className={`service-header bg-gradient-to-r from-teal-600 to-emerald-600 text-white py-12 md:py-16 transition-all duration-700 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"}`}
        >
          <div className="container mx-auto px-4 max-w-4xl">
            <div className="flex items-start gap-4 mb-4">
              <div className="bg-white/20 backdrop-blur-sm p-3 rounded-2xl">
                <ServiceIcon className="w-8 h-8 text-white" />
              </div>
              <div className="flex-1">
                <div className="flex items-center gap-2 mb-2">
                  <h1 className="text-3xl md:text-4xl font-extrabold">{service.title}</h1>
                  <div className="bg-gold-500 text-teal-900 px-3 py-1 rounded-full text-xs font-bold flex items-center gap-1">
                    <Shield className="w-3 h-3" />
                    Verified
                  </div>
                </div>
                <p className="text-emerald-50 text-sm mb-1">Last updated: {service.verified}</p>
                <p className="text-white/90 text-base md:text-lg">{service.description}</p>
              </div>
            </div>
          </div>
        </section>

        <div className="container mx-auto px-4 max-w-4xl py-8 space-y-8">
          {/* Official Fee */}
          <Card
            className={`service-section border-2 border-teal-200 shadow-lg hover:shadow-xl transition-all duration-500 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"}`}
            style={{ transitionDelay: "100ms" }}
          >
            <CardHeader className="bg-gradient-to-r from-teal-50 to-emerald-50">
              <CardTitle className="flex items-center gap-2 text-teal-900">
                <DollarSign className="w-6 h-6 text-gold-500" />
                Official Fee
              </CardTitle>
            </CardHeader>
            <CardContent className="pt-6">
              <div className="text-center">
                <p className="text-sm text-slate-600 mb-2">Total Official Cost</p>
                <p className="text-5xl md:text-6xl font-extrabold text-teal-700 mb-2">
                  {service.officialFee === 0 ? "FREE" : `Le ${service.officialFee.toLocaleString()}`}
                </p>
                <p className="text-xs text-slate-500">Sierra Leone Leones (SLL)</p>
              </div>
            </CardContent>
          </Card>

          {/* Prerequisites */}
          <Card
            className={`service-section shadow-lg hover:shadow-xl transition-all duration-500 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"}`}
            style={{ transitionDelay: "200ms" }}
          >
            <CardHeader className="bg-gradient-to-r from-slate-50 to-slate-100">
              <CardTitle className="flex items-center gap-2 text-teal-900">
                <FileCheck className="w-6 h-6 text-emerald-600" />
                Required Documents
              </CardTitle>
              <CardDescription>Make sure you have all these documents before visiting</CardDescription>
            </CardHeader>
            <CardContent className="pt-6 space-y-4">
              <div className="grid gap-3">
                {service.prerequisites.map((prereq: any, index: number) => {
                  const PrereqIcon = prereq.icon
                  return (
                    <div
                      key={index}
                      className="flex items-center gap-3 p-3 bg-slate-50 rounded-xl hover:bg-emerald-50 transition-colors duration-300 group"
                    >
                      <CheckCircle2 className="w-5 h-5 text-emerald-600 flex-shrink-0 group-hover:scale-110 transition-transform duration-300" />
                      <PrereqIcon className="w-5 h-5 text-teal-600 flex-shrink-0" />
                      <span className="text-slate-700 font-medium">{prereq.name}</span>
                    </div>
                  )
                })}
              </div>
              <Button className="w-full bg-teal-600 hover:bg-teal-700 text-white hover:scale-[1.02] transition-transform duration-300">
                <Download className="w-4 h-4 mr-2" />
                Download Checklist PDF
              </Button>
            </CardContent>
          </Card>

          {/* Step-by-Step Instructions */}
          <Card
            className={`service-section shadow-lg hover:shadow-xl transition-all duration-500 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"}`}
            style={{ transitionDelay: "300ms" }}
          >
            <CardHeader className="bg-gradient-to-r from-teal-50 to-emerald-50">
              <CardTitle className="flex items-center gap-2 text-teal-900">
                <FileText className="w-6 h-6 text-teal-600" />
                Step-by-Step Instructions
              </CardTitle>
              <CardDescription>
                <div className="flex items-center gap-4 mt-2 flex-wrap">
                  <span className="flex items-center gap-1 text-emerald-700 font-semibold">
                    <Clock className="w-4 h-4" />
                    Processing: {service.processingTime}
                  </span>
                  <span className="flex items-center gap-1 text-gold-700 font-semibold">
                    <Calendar className="w-4 h-4" />
                    {service.bestTime}
                  </span>
                </div>
              </CardDescription>
            </CardHeader>
            <CardContent className="pt-6">
              <div className="space-y-4">
                {service.steps.map((step: any, index: number) => (
                  <div key={index} className="flex gap-4 group">
                    <div className="flex-shrink-0 w-10 h-10 bg-gradient-to-br from-teal-600 to-emerald-600 text-white rounded-full flex items-center justify-center font-bold text-lg group-hover:scale-110 transition-transform duration-300">
                      {step.step}
                    </div>
                    <div className="flex-1 pb-4 border-l-2 border-dashed border-slate-200 pl-6 -mt-1">
                      <h4 className="font-bold text-slate-900 mb-1">{step.title}</h4>
                      <p className="text-sm text-slate-600 mb-2">{step.description}</p>
                      <span className="inline-flex items-center gap-1 text-xs text-emerald-700 font-semibold bg-emerald-50 px-2 py-1 rounded-full">
                        <Clock className="w-3 h-3" />
                        {step.time}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Agency Locator */}
          <Card
            className={`service-section shadow-lg hover:shadow-xl transition-all duration-500 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"}`}
            style={{ transitionDelay: "400ms" }}
          >
            <CardHeader className="bg-gradient-to-r from-slate-50 to-slate-100">
              <CardTitle className="flex items-center gap-2 text-teal-900">
                <MapPin className="w-6 h-6 text-red-600" />
                Agency Location
              </CardTitle>
            </CardHeader>
            <CardContent className="pt-6 space-y-4">
              {/* Map Preview */}
              <div className="relative w-full h-48 bg-gradient-to-br from-emerald-100 to-teal-100 rounded-xl overflow-hidden group cursor-pointer">
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="map-pin-pulse">
                    <MapPin className="w-12 h-12 text-red-600 drop-shadow-lg" />
                  </div>
                </div>
                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors duration-300 flex items-center justify-center">
                  <div className="opacity-0 group-hover:opacity-100 transition-opacity duration-300 bg-white px-4 py-2 rounded-lg shadow-lg flex items-center gap-2">
                    <ExternalLink className="w-4 h-4 text-teal-600" />
                    <span className="text-sm font-semibold text-teal-900">Open in Maps</span>
                  </div>
                </div>
              </div>

              {/* Agency Details */}
              <div className="space-y-3">
                <h4 className="font-bold text-lg text-teal-900">{service.agency.name}</h4>
                <div className="flex items-start gap-2 text-slate-700">
                  <Building2 className="w-5 h-5 text-teal-600 flex-shrink-0 mt-0.5" />
                  <span className="text-sm">{service.agency.address}</span>
                </div>
                <div className="flex items-center gap-2 text-slate-700">
                  <Clock className="w-5 h-5 text-emerald-600 flex-shrink-0" />
                  <span className="text-sm">{service.agency.hours}</span>
                </div>
                <div className="flex items-center gap-2 text-slate-700">
                  <Phone className="w-5 h-5 text-gold-600 flex-shrink-0" />
                  <span className="text-sm font-semibold">{service.agency.phone}</span>
                </div>
              </div>

              <Button className="w-full bg-emerald-600 hover:bg-emerald-700 text-white hover:scale-[1.02] transition-transform duration-300">
                <ExternalLink className="w-4 h-4 mr-2" />
                Open in Google Maps
              </Button>
            </CardContent>
          </Card>

          {/* Download Forms */}
          <Card
            className={`service-section shadow-lg hover:shadow-xl transition-all duration-500 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"}`}
            style={{ transitionDelay: "500ms" }}
          >
            <CardHeader className="bg-gradient-to-r from-teal-50 to-emerald-50">
              <CardTitle className="flex items-center gap-2 text-teal-900">
                <Download className="w-6 h-6 text-teal-600" />
                Download Forms
              </CardTitle>
              <CardDescription>Get all required forms in PDF format</CardDescription>
            </CardHeader>
            <CardContent className="pt-6">
              <div className="grid md:grid-cols-2 gap-4">
                {service.forms.map((form: any, index: number) => (
                  <div
                    key={index}
                    className="form-card p-4 bg-slate-50 rounded-xl border-2 border-slate-200 hover:border-teal-400 hover:shadow-md cursor-pointer group"
                  >
                    <div className="flex items-center gap-3">
                      <div className="bg-red-100 p-2 rounded-lg group-hover:scale-110 transition-transform duration-300">
                        <FileText className="w-6 h-6 text-red-600" />
                      </div>
                      <div className="flex-1">
                        <p className="font-semibold text-slate-900 text-sm">{form.name}</p>
                        <p className="text-xs text-slate-500">PDF • {form.size}</p>
                      </div>
                      <Download className="w-5 h-5 text-teal-600 group-hover:translate-y-1 transition-transform duration-300" />
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Total Cost Calculator */}
          <Card
            className={`service-section shadow-lg hover:shadow-xl transition-all duration-500 border-2 border-gold-200 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"}`}
            style={{ transitionDelay: "600ms" }}
          >
            <CardHeader className="bg-gradient-to-r from-gold-50 to-yellow-50">
              <CardTitle className="flex items-center gap-2 text-teal-900">
                <Calculator className="w-6 h-6 text-gold-600" />
                Cost Calculator
              </CardTitle>
              <CardDescription>Calculate your exact official total based on service options</CardDescription>
            </CardHeader>
            <CardContent className="pt-6 space-y-4">
              <div>
                <Label htmlFor="service-option" className="text-slate-700 font-semibold mb-2 block">
                  Select Service Type
                </Label>
                <Select value={selectedOption} onValueChange={setSelectedOption}>
                  <SelectTrigger id="service-option" className="w-full">
                    <SelectValue placeholder="Choose an option..." />
                  </SelectTrigger>
                  <SelectContent>
                    {service.calculator.options.map((option: any, index: number) => (
                      <SelectItem key={index} value={option.label}>
                        {option.label} - Le {option.value.toLocaleString()}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              {calculatedTotal > 0 && (
                <div className="bg-gradient-to-r from-teal-600 to-emerald-600 text-white p-6 rounded-xl text-center animate-in slide-in-from-bottom duration-500">
                  <p className="text-sm mb-2">Your Total Official Cost</p>
                  <p className="text-4xl font-extrabold">
                    {calculatedTotal === 0 ? "FREE" : `Le ${calculatedTotal.toLocaleString()}`}
                  </p>
                  <p className="text-xs mt-2 text-emerald-100">No hidden fees. This is the exact amount.</p>
                </div>
              )}
            </CardContent>
          </Card>

          {/* User Ratings & Feedback */}
          <Card
            className={`service-section shadow-lg hover:shadow-xl transition-all duration-500 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"}`}
            style={{ transitionDelay: "700ms" }}
          >
            <CardHeader className="bg-gradient-to-r from-slate-50 to-slate-100">
              <CardTitle className="flex items-center gap-2 text-teal-900">
                <Star className="w-6 h-6 text-gold-500" />
                User Ratings & Feedback
              </CardTitle>
              <CardDescription>
                <div className="flex items-center gap-2 mt-2">
                  <div className="flex items-center gap-1">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <Star
                        key={star}
                        className={`w-5 h-5 ${star <= Math.round(service.rating) ? "fill-gold-500 text-gold-500" : "text-slate-300"}`}
                      />
                    ))}
                  </div>
                  <span className="font-semibold text-slate-900">{service.rating}</span>
                  <span className="text-slate-500">({service.totalReviews} reviews)</span>
                </div>
              </CardDescription>
            </CardHeader>
            <CardContent className="pt-6 space-y-4">
              <div>
                <Label className="text-slate-700 font-semibold mb-2 block">Rate this service</Label>
                <div className="flex gap-2">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <button
                      key={star}
                      onClick={() => setRating(star)}
                      className="hover:scale-125 transition-transform duration-200"
                    >
                      <Star
                        className={`w-8 h-8 ${star <= rating ? "fill-gold-500 text-gold-500" : "text-slate-300 hover:text-gold-400"}`}
                      />
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <Label htmlFor="comment" className="text-slate-700 font-semibold mb-2 block">
                  Your feedback (optional)
                </Label>
                <Textarea
                  id="comment"
                  placeholder="Share your experience with this service..."
                  value={comment}
                  onChange={(e) => setComment(e.target.value)}
                  rows={4}
                  className="resize-none"
                />
              </div>

              <div className="flex gap-3">
                <Button className="flex-1 bg-teal-600 hover:bg-teal-700 text-white hover:scale-[1.02] transition-transform duration-300">
                  Submit Feedback
                </Button>
                <Button
                  variant="outline"
                  className="flex-1 border-gold-500 text-gold-700 hover:bg-gold-50 hover:scale-[1.02] transition-transform duration-300 bg-transparent"
                >
                  <AlertCircle className="w-4 h-4 mr-2" />
                  Report Outdated Info
                </Button>
              </div>
            </CardContent>
          </Card>

          {/* Related Services */}
          <Card
            className={`service-section shadow-lg hover:shadow-xl transition-all duration-500 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"}`}
            style={{ transitionDelay: "800ms" }}
          >
            <CardHeader className="bg-gradient-to-r from-teal-50 to-emerald-50">
              <CardTitle className="flex items-center gap-2 text-teal-900">
                <FileText className="w-6 h-6 text-emerald-600" />
                Related Services
              </CardTitle>
              <CardDescription>You might also need these services</CardDescription>
            </CardHeader>
            <CardContent className="pt-6">
              <div className="grid md:grid-cols-3 gap-4">
                {service.relatedServices.map((related: any, index: number) => {
                  const RelatedIcon = iconMap[related.icon]
                  return (
                    <Link key={index} href={`/services/${related.slug}`}>
                      <div className="related-card p-4 bg-gradient-to-br from-slate-50 to-emerald-50 rounded-xl border-2 border-slate-200 hover:border-teal-400 hover:shadow-md cursor-pointer group h-full">
                        <div className="flex items-center gap-3">
                          <div className="bg-teal-100 p-2 rounded-lg group-hover:scale-110 group-hover:rotate-3 transition-all duration-300">
                            <RelatedIcon className="w-6 h-6 text-teal-600" />
                          </div>
                          <p className="font-semibold text-slate-900 text-sm flex-1">{related.title}</p>
                        </div>
                      </div>
                    </Link>
                  )
                })}
              </div>
            </CardContent>
          </Card>
        </div>
      </main>

      <Footer />
    </div>
  )
}
