import NewsList from "@/components/NewsList.js";
import Link from "next/link";

export default function NewsPage() {
  return (
    <div
      className="min-h-screen bg-gradient-to-br from-sky-100 via-white to-blue-100 flex flex-col relative overflow-hidden"
      style={{
        backgroundImage: "url('/metro2.jpg')",
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundRepeat: "no-repeat",
        backgroundColor: "#e0f2fe",
      }}
    >
      {/* Gradient overlay for contrast */}
      <div className="absolute inset-0 bg-gradient-to-b from-sky-900/30 via-white/10 to-blue-900/30"></div>

      {/* --- Navigation --- */}
      <nav className="relative z-20 w-full flex justify-between items-center pt-6 px-6 md:px-10">
        <Link
          href="/"
          className="text-2xl font-bold text-white hover:text-sky-200 transition-all duration-300"
          style={{ textShadow: "0 2px 8px rgba(0,0,0,0.4)" }}
        >
          Kochi Water Metro
        </Link>

        <div className="flex flex-wrap justify-end gap-3">
          <Link
            href="/terminals"
            className="bg-white/10 hover:bg-white/20 text-white font-semibold py-2 px-5 rounded-lg border border-white/30 transition-all duration-300 hover:scale-105 hover:shadow-[0_8px_16px_rgba(255,255,255,0.3)] text-sm"
          >
            Terminals
          </Link>

          <Link
            href="/booking"
            className="bg-green-500/20 hover:bg-green-500/30 text-white font-semibold py-2 px-5 rounded-lg border border-green-300/60 transition-all duration-300 hover:scale-105 hover:shadow-[0_8px_16px_rgba(34,197,94,0.4)] text-sm"
          >
            Book Now
          </Link>

          <Link
            href="/image"
            className="bg-white/10 hover:bg-white/20 text-white font-semibold py-2 px-5 rounded-lg border border-white/30 transition-all duration-300 hover:scale-105 hover:shadow-[0_8px_16px_rgba(255,255,255,0.3)] text-sm"
          >
            Gallery
          </Link>
        </div>
      </nav>

      {/* --- Hero Header --- */}
      <div className="relative z-10 pt-12 pb-10 px-4 text-center">
        <div className="max-w-5xl mx-auto">
          <div className="inline-block mb-4">
            <span className="text-sm font-semibold text-sky-800 uppercase tracking-wider px-4 py-2 rounded-full bg-white/20 backdrop-blur-sm border border-white/30">
              Latest Updates
            </span>
          </div>

          <h1 className="text-4xl md:text-6xl font-bold text-white mb-4 leading-tight drop-shadow-lg">
            Exclusive <span className="text-sky-300">WaterMetro</span> News
          </h1>

          <p className="text-lg md:text-xl text-white/90 max-w-2xl mx-auto font-medium drop-shadow-md">
            Stay informed with the latest developments, announcements, and stories from Kochi's water transport system.
          </p>
        </div>
      </div>

      {/* --- News Section --- */}
      <div className="relative z-10 flex-1 py-8 px-4 w-full text-black">
        <div className="max-w-5xl mx-auto grid gap-8">
          {/* Each news card is 60% transparent with dark text */}
          <NewsList />
        </div>
      </div>

      {/* Footer spacer */}
      <div className="relative z-10 h-16"></div>
    </div>
  );
}
