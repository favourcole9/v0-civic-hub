export default function Loading() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-[#f8faf9]">
      <div className="text-center">
        <div className="w-16 h-16 border-4 border-[#006C70] border-t-transparent rounded-full animate-spin mx-auto mb-4" />
        <p className="text-lg font-medium text-[#006C70]">Loading documents...</p>
      </div>
    </div>
  )
}
