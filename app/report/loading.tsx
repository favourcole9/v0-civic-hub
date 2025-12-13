import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"

export default function Loading() {
  return (
    <>
      <Navbar />
      <main className="min-h-screen bg-[#f8faf9] py-12 px-4">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12 animate-pulse">
            <div className="h-12 bg-slate-200 rounded-xl w-3/4 mx-auto mb-4" />
            <div className="h-6 bg-slate-200 rounded-lg w-1/2 mx-auto mb-8" />
            <div className="h-16 bg-slate-200 rounded-xl w-2/3 mx-auto" />
          </div>
          <div className="bg-white rounded-2xl shadow-sm p-8 animate-pulse">
            <div className="space-y-6">
              <div className="h-10 bg-slate-200 rounded-xl" />
              <div className="h-10 bg-slate-200 rounded-xl" />
              <div className="h-32 bg-slate-200 rounded-xl" />
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </>
  )
}
