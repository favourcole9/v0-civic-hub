"use client"

import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import {
  Search,
  FileText,
  CreditCard,
  Car,
  Building2,
  ShieldAlert,
  Users,
  MapPin,
  Smartphone,
  Home,
  Briefcase,
  GraduationCap,
  Heart,
} from "lucide-react"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"

export default function HomePage() {
  return (
    <div className="min-h-screen flex flex-col">
      <section className="relative overflow-hidden bg-gradient-to-br from-[#1e3a8a] via-[#0d9488] to-[#ca8a04] animate-gradient">
        {/* Animated background with African-inspired pattern */}
        <div className="absolute inset-0 african-pattern-dots text-white pointer-events-none" />
        <div className="absolute inset-0 opacity-20">
          <div className="absolute top-20 left-10 w-72 h-72 bg-white rounded-full blur-3xl animate-pulse" />
          <div className="absolute bottom-20 right-10 w-96 h-96 bg-teal-200 rounded-full blur-3xl animate-pulse delay-1000" />
        </div>

        <div className="relative px-4 py-16 md:py-24">
          <div className="max-w-4xl mx-auto text-center">
            <div className="mb-8 animate-fade-in">
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-4 text-balance">
                Your One-Stop Civic Information Portal
              </h1>
              <p className="text-xl md:text-2xl text-white/95 mb-10 text-pretty">
                Official prices. Verified processes. Zero middlemen.
              </p>
            </div>

            {/* Animated search bar */}
            <div className="relative max-w-2xl mx-auto animate-slide-up delay-200">
              <div className="relative group">
                <Search className="absolute left-5 top-1/2 -translate-y-1/2 text-muted-foreground h-6 w-6 transition-transform group-focus-within:scale-110 group-focus-within:text-primary" />
                <Input
                  type="search"
                  placeholder="Search for a service… (Passport, NCRA, Driver's License)"
                  className="pl-14 pr-6 py-7 text-base md:text-lg rounded-2xl shadow-2xl bg-white border-0 transition-all focus:shadow-[0_0_40px_rgba(255,255,255,0.4)] focus:scale-[1.02]"
                />
              </div>
            </div>
          </div>
        </div>
      </section>
      {/* </CHANGE> */}

      <main className="flex-1">
        <section className="px-4 py-12 md:py-16 bg-gradient-to-b from-slate-50 to-white dark:from-slate-950 dark:to-slate-900">
          <div className="max-w-6xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-bold text-center mb-10 text-balance">Quick Actions</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
              {[
                { icon: FileText, title: "Passport Services", color: "from-blue-600 to-cyan-500" },
                { icon: CreditCard, title: "National ID (NCRA)", color: "from-teal-600 to-emerald-500" },
                { icon: Car, title: "Driver's License", color: "from-indigo-600 to-blue-500" },
                { icon: Building2, title: "Business Registration", color: "from-amber-600 to-yellow-500" },
              ].map((service, i) => (
                <Card
                  key={i}
                  className="group hover:shadow-2xl hover:-translate-y-2 transition-all duration-300 cursor-pointer rounded-2xl border-2 border-transparent hover:border-teal-500/20 overflow-hidden"
                >
                  <CardContent className="p-6 relative">
                    <div className="absolute top-0 right-0 w-20 h-20 african-pattern text-teal-600 pointer-events-none" />
                    <div
                      className={`relative bg-gradient-to-br ${service.color} p-4 rounded-xl mb-4 group-hover:scale-110 transition-transform duration-300 shadow-lg`}
                    >
                      <service.icon className="h-8 w-8 text-white" />
                    </div>
                    <h3 className="font-semibold text-lg text-balance">{service.title}</h3>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>
        {/* </CHANGE> */}

        <section className="px-4 py-12 md:py-16">
          <div className="max-w-6xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-bold text-center mb-10 text-balance">Most Requested Services</h2>
            <div className="flex gap-3 overflow-x-auto pb-4 scrollbar-hide snap-x snap-mandatory px-2">
              {[
                { icon: FileText, name: "Birth Certificate" },
                { icon: GraduationCap, name: "School Records" },
                { icon: Heart, name: "Marriage License" },
                { icon: Home, name: "Property Tax" },
                { icon: Briefcase, name: "Work Permit" },
                { icon: Smartphone, name: "SIM Registration" },
                { icon: MapPin, name: "Land Registry" },
              ].map((service, i) => (
                <div
                  key={i}
                  className="flex-shrink-0 snap-center opacity-0 animate-fade-in"
                  style={{ animationDelay: `${i * 0.1}s`, animationFillMode: "forwards" }}
                >
                  <Card className="hover:shadow-xl transition-all duration-300 cursor-pointer rounded-full border-2 hover:border-teal-500 hover:bg-gradient-to-br hover:from-teal-50 hover:to-blue-50 dark:hover:from-teal-950/30 dark:hover:to-blue-950/30">
                    <CardContent className="px-6 py-4 flex items-center gap-3">
                      <service.icon className="h-5 w-5 text-teal-600 dark:text-teal-400 shrink-0" />
                      <span className="font-medium whitespace-nowrap">{service.name}</span>
                    </CardContent>
                  </Card>
                </div>
              ))}
            </div>
          </div>
        </section>
        {/* </CHANGE> */}

        <section className="px-4 py-12 md:py-16 bg-gradient-to-br from-amber-50 via-yellow-50 to-orange-50 dark:from-amber-950/20 dark:via-yellow-950/20 dark:to-orange-950/20">
          <div className="max-w-4xl mx-auto">
            <Card className="border-amber-300 dark:border-amber-700 bg-gradient-to-br from-amber-100 to-yellow-100 dark:from-amber-950/50 dark:to-yellow-950/50 rounded-2xl shadow-2xl overflow-hidden relative">
              {/* African pattern overlay */}
              <div className="absolute inset-0 african-pattern text-amber-600 pointer-events-none" />
              <CardContent className="p-8 md:p-12 text-center relative z-10">
                {/* Animated shield icon */}
                <div className="flex justify-center mb-6">
                  <div className="relative">
                    <div className="absolute inset-0 bg-amber-500 rounded-full blur-xl opacity-60 animate-pulse" />
                    <div className="relative bg-gradient-to-br from-amber-500 to-orange-600 p-5 rounded-full shadow-lg">
                      <ShieldAlert className="h-10 w-10 text-white animate-bounce" />
                    </div>
                  </div>
                </div>
                <h2 className="text-3xl md:text-4xl font-bold mb-4 text-amber-900 dark:text-amber-100 text-balance">
                  Avoid Middlemen
                </h2>
                <p className="text-lg md:text-xl text-amber-800 dark:text-amber-200 max-w-2xl mx-auto text-pretty">
                  See official prices and requirements before you visit.
                </p>
              </CardContent>
            </Card>
          </div>
        </section>
        {/* </CHANGE> */}

        <section className="px-4 py-12 md:py-16">
          <div className="max-w-3xl mx-auto">
            <Card className="rounded-2xl shadow-xl border-2 border-slate-200 dark:border-slate-800 hover:border-teal-500/30 transition-colors">
              <CardContent className="p-8 md:p-12 relative">
                <div className="absolute top-0 left-0 w-32 h-32 african-pattern-dots text-teal-600 pointer-events-none" />
                <div className="flex justify-center mb-6">
                  <div className="bg-gradient-to-br from-blue-600 via-teal-600 to-yellow-600 p-4 rounded-full shadow-lg">
                    <Users className="h-10 w-10 text-white animate-pulse" />
                  </div>
                </div>
                <h2 className="text-3xl md:text-4xl font-bold mb-4 text-center text-balance">
                  Find Your Representative
                </h2>
                <p className="text-muted-foreground mb-8 text-center text-pretty">
                  Connect with your elected officials and local government representatives
                </p>

                {/* Mini form */}
                <div className="space-y-4 max-w-md mx-auto mb-6">
                  <Select>
                    <SelectTrigger className="rounded-xl py-6 border-2 hover:border-teal-500 transition-colors">
                      <SelectValue placeholder="Select District" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="district1">Western District</SelectItem>
                      <SelectItem value="district2">Eastern District</SelectItem>
                      <SelectItem value="district3">Northern District</SelectItem>
                      <SelectItem value="district4">Southern District</SelectItem>
                    </SelectContent>
                  </Select>

                  <Select>
                    <SelectTrigger className="rounded-xl py-6 border-2 hover:border-teal-500 transition-colors">
                      <SelectValue placeholder="Select Constituency" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="const1">Constituency 001</SelectItem>
                      <SelectItem value="const2">Constituency 002</SelectItem>
                      <SelectItem value="const3">Constituency 003</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="text-center">
                  <Button
                    size="lg"
                    className="rounded-xl px-10 py-6 bg-gradient-to-r from-blue-600 via-teal-600 to-yellow-600 hover:shadow-2xl transition-all hover:scale-105 text-white font-semibold"
                  >
                    Open Full Finder
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>
        </section>
        {/* </CHANGE> */}

        <section className="px-4 py-12 md:py-16 bg-gradient-to-b from-slate-50 to-slate-100 dark:from-slate-950 dark:to-slate-900">
          <div className="max-w-5xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-bold text-center mb-10 text-balance">
              Locate Approved Government Offices Near You
            </h2>
            <Card className="rounded-2xl overflow-hidden shadow-2xl border-2 border-slate-200 dark:border-slate-800">
              <CardContent className="p-0">
                <div className="relative bg-gradient-to-br from-slate-200 via-teal-100 to-blue-100 dark:from-slate-800 dark:via-teal-950/30 dark:to-blue-950/30 aspect-video flex items-center justify-center">
                  <div className="absolute inset-0 african-pattern-dots text-teal-600 pointer-events-none" />
                  <div className="text-center p-8 relative z-10">
                    <div className="relative inline-block">
                      <div className="absolute inset-0 bg-teal-500 rounded-full blur-xl opacity-30 animate-pulse" />
                      <MapPin className="relative h-16 w-16 mx-auto mb-4 text-teal-600 dark:text-teal-400 animate-bounce" />
                    </div>
                    <p className="text-lg font-semibold text-slate-700 dark:text-slate-300">Interactive map preview</p>
                    <p className="text-sm text-slate-600 dark:text-slate-400 mt-2">
                      Click to view nearby government offices
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </section>
        {/* </CHANGE> */}

        {/* View All Services */}
        <section className="px-4 py-12 md:py-16">
          <div className="text-center">
            <Button
              size="lg"
              variant="outline"
              className="rounded-xl px-12 py-6 text-lg border-2 border-slate-300 hover:bg-gradient-to-r hover:from-blue-600 hover:via-teal-600 hover:to-yellow-600 hover:text-white hover:border-transparent transition-all bg-transparent hover:shadow-xl hover:scale-105 font-semibold"
            >
              View All Services
            </Button>
          </div>
        </section>
      </main>

      <footer className="border-t bg-gradient-to-b from-slate-100 to-slate-200 dark:from-slate-900 dark:to-slate-950 px-4 py-10 mt-auto relative">
        <div className="absolute bottom-0 right-0 w-40 h-40 african-pattern text-teal-600 opacity-50 pointer-events-none" />
        <div className="max-w-5xl mx-auto text-center relative z-10">
          <div className="flex flex-wrap justify-center items-center gap-6 text-sm font-medium">
            <a href="#" className="hover:text-teal-600 transition-colors flex items-center gap-2 group">
              <div className="w-7 h-7 rounded-full bg-teal-100 dark:bg-teal-900/30 flex items-center justify-center group-hover:bg-teal-200 dark:group-hover:bg-teal-800/40 transition-colors">
                <FileText className="h-3.5 w-3.5 text-teal-600 dark:text-teal-400" />
              </div>
              <span>About</span>
            </a>
            <span className="text-slate-400">•</span>
            <a href="#" className="hover:text-teal-600 transition-colors flex items-center gap-2 group">
              <div className="w-7 h-7 rounded-full bg-teal-100 dark:bg-teal-900/30 flex items-center justify-center group-hover:bg-teal-200 dark:group-hover:bg-teal-800/40 transition-colors">
                <Users className="h-3.5 w-3.5 text-teal-600 dark:text-teal-400" />
              </div>
              <span>Contact</span>
            </a>
            <span className="text-slate-400">•</span>
            <a href="#" className="hover:text-teal-600 transition-colors flex items-center gap-2 group">
              <div className="w-7 h-7 rounded-full bg-teal-100 dark:bg-teal-900/30 flex items-center justify-center group-hover:bg-teal-200 dark:group-hover:bg-teal-800/40 transition-colors">
                <ShieldAlert className="h-3.5 w-3.5 text-teal-600 dark:text-teal-400" />
              </div>
              <span>Privacy</span>
            </a>
          </div>
        </div>
      </footer>
      {/* </CHANGE> */}
    </div>
  )
}
