export default function Loading() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-[#f8faf9]">
      <div className="text-center">
        <div className="animate-spin rounded-full h-16 w-16 border-4 border-[#006C70] border-t-transparent mx-auto mb-4"></div>
        <p className="text-[#006C70] font-extrabold">Loading representatives...</p>
      </div>
    </div>
  )
}
