export default function Loading() {
  return (
    <div className="min-h-screen bg-white flex items-center justify-center">
      <div className="text-center">
        <div className="animate-spin rounded-full h-16 w-16 border-t-4 border-[#006C70] border-solid mx-auto mb-4"></div>
        <p className="text-lg font-medium text-slate-600">Loading about page...</p>
      </div>
    </div>
  )
}
