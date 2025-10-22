import Link from "next/link";

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col px-4 pb-16 relative overflow-hidden">
      {/* --- Background Video --- */}
      <video
        autoPlay
        loop
        muted
        playsInline
        className="absolute inset-0 w-full h-full object-cover"
      >
        <source src="/watermetro.mp4" type="video/mp4" />
        Your browser does not support the video tag.
      </video>

      {/* --- Semi-transparent overlay for readability --- */}
      <div className="absolute inset-0 bg-black/30 pointer-events-none"></div>

      {/* --- NAVIGATION BUTTONS - TOP RIGHT --- */}
      <nav className="relative z-10 w-full flex justify-end pt-6 px-4">
        <div className="flex flex-wrap justify-end gap-3">
          {[
            { href: "/terminals", label: "View Terminals" },
            { href: "/booking", label: "Book Now" },
            { href: "/news", label: "Exclusive News" },
            { href: "/image", label: "Gallery" },
          ].map((btn, i) => (
            <Link
              key={i}
              href={btn.href}
              className="text-white font-semibold py-2.5 px-6 rounded-lg border border-white/50 
                         bg-white/20 backdrop-blur-md transition-all duration-300 
                         hover:bg-white/30 hover:scale-110 hover:shadow-[0_8px_20px_rgba(255,255,255,0.4)] 
                         focus:ring-4 focus:ring-white/50"
              style={{
                textShadow: "0 2px 4px rgba(0,0,0,0.3)",
                opacity: 0.8, // 80% transparency
              }}
            >
              {btn.label}
            </Link>
          ))}
        </div>
      </nav>

      {/* --- Center Spacer (optional, keeps layout balanced) --- */}
      <div className="relative z-10 flex flex-col items-center justify-center flex-1 w-full"></div>
    </div>
  );
}
