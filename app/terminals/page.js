"use client";

import { useState } from "react";
import Link from "next/link";

export default function TerminalsPage() {
  const [searchTerm, setSearchTerm] = useState("");

  const terminals = [
    { name: "Vyttila Terminal", location: "Vyttila" },
    { name: "High Court Terminal", location: "Marine Drive" },
    { name: "Kakkanad Terminal", location: "Kakkanad" },
    { name: "South Chittoor Terminal", location: "Chittoor" },
    { name: "Bolgatty Terminal", location: "Bolgatty Island" },
    { name: "Fort Kochi Terminal", location: "Fort Kochi" },
    { name: "South Fort Terminal", location: "Thevara" },
    { name: "West Port Terminal", location: "Willington Island" },
  ];

  const filtered = terminals.filter(
    (t) =>
      t.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      t.location.toLowerCase().includes(searchTerm.toLowerCase())
  );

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
      {/* Gradient overlay for clarity */}
      <div className="absolute inset-0 bg-gradient-to-b from-sky-900/40 via-white/60 to-blue-900/30"></div>

      {/* --- STICKY NAVIGATION HEADER --- */}
      <nav className="sticky top-0 z-30 w-full bg-white/10 backdrop-blur-xl border-b border-white/20 shadow-lg">
        <div className="max-w-6xl mx-auto px-6 py-4 flex justify-between items-center">
          <Link
            href="/"
            className="text-xl font-bold text-white hover:text-sky-200 transition-all duration-300"
            style={{ textShadow: "0 2px 8px rgba(0,0,0,0.4)" }}
          >
            Kochi Water Metro
          </Link>

          <div className="flex flex-wrap gap-2">
            <Link
              href="/news"
              className="bg-white/20 backdrop-blur-md hover:bg-white/30 text-white font-semibold py-2 px-4 rounded-lg border border-white/40 transition-all duration-300 hover:scale-105 hover:shadow-[0_8px_16px_rgba(0,0,0,0.3)] text-sm"
              style={{ textShadow: "0 2px 4px rgba(0,0,0,0.3)" }}
            >
              News
            </Link>

            <Link
              href="/booking"
              className="bg-green-500/30 backdrop-blur-md hover:bg-green-500/40 text-white font-semibold py-2 px-4 rounded-lg border border-green-300/60 transition-all duration-300 hover:scale-105 hover:shadow-[0_8px_16px_rgba(34,197,94,0.4)] text-sm"
              style={{ textShadow: "0 2px 4px rgba(0,0,0,0.3)" }}
            >
              Book Now
            </Link>

            <Link
              href="/image"
              className="bg-white/20 backdrop-blur-md hover:bg-white/30 text-white font-semibold py-2 px-4 rounded-lg border border-white/40 transition-all duration-300 hover:scale-105 hover:shadow-[0_8px_16px_rgba(0,0,0,0.3)] text-sm"
              style={{ textShadow: "0 2px 4px rgba(0,0,0,0.3)" }}
            >
              Gallery
            </Link>
          </div>
        </div>
      </nav>

      {/* --- HERO HEADER SECTION --- */}
      <div className="relative z-10 flex flex-col justify-center items-center pt-16 pb-24 px-4 text-center">
        <h1
          className="text-4xl md:text-5xl font-bold text-white mb-3 leading-tight"
          style={{
            textShadow:
              "0 4px 12px rgba(0,0,0,0.5), 0 2px 4px rgba(0,0,0,0.3)",
          }}
        >
          All <span className="text-sky-300">Terminals</span>
        </h1>
        <p
          className="text-lg text-white/90 font-medium mb-12"
          style={{ textShadow: "0 2px 8px rgba(0,0,0,0.4)" }}
        >
          Find and explore water metro terminals across Kochi
        </p>

        {/* --- SEARCH BAR (Moved to bottom center) --- */}
        <div className="w-full max-w-2xl bg-white/90 backdrop-blur-xl rounded-2xl shadow-2xl border border-white/60 p-6 absolute bottom-[-3rem] left-1/2 transform -translate-x-1/2">
          <div className="flex items-center gap-4">
            {/* Search Icon */}
            <div className="flex-shrink-0 w-12 h-12 bg-gradient-to-br from-sky-500 to-sky-600 rounded-xl flex items-center justify-center shadow-lg">
              <svg
                className="w-6 h-6 text-white"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
                />
              </svg>
            </div>

            {/* Search Input */}
            <input
              type="text"
              placeholder="Search terminals by name or location..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="flex-1 px-4 py-3 text-lg rounded-xl border-2 border-transparent focus:border-sky-500 focus:ring-4 focus:ring-sky-200 outline-none transition-all text-gray-700 placeholder-gray-400 bg-gray-50"
            />

            {/* Clear Button */}
            {searchTerm && (
              <button
                onClick={() => setSearchTerm("")}
                className="flex-shrink-0 w-10 h-10 bg-gray-200 hover:bg-gray-300 rounded-xl flex items-center justify-center transition-all hover:scale-110"
                aria-label="Clear search"
              >
                <svg
                  className="w-5 h-5 text-gray-600"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M6 18L18 6M6 6l12 12"
                  />
                </svg>
              </button>
            )}
          </div>

          {/* Search Results Count */}
          {searchTerm && (
            <div className="mt-3 pt-3 border-t border-gray-200">
              <p className="text-sm text-gray-600 flex items-center gap-2">
                <span className="w-2 h-2 bg-sky-500 rounded-full animate-pulse"></span>
                Searching for "{searchTerm}"
              </p>
            </div>
          )}
        </div>
      </div>

      {/* --- TERMINALS GRID --- */}
      <div className="relative z-10 flex-1 px-6 pt-24 pb-12 w-full">
        <div className="max-w-6xl mx-auto grid sm:grid-cols-2 md:grid-cols-3 gap-8">
          {filtered.map((t, i) => (
            <div
              key={i}
              className="bg-white/10 backdrop-blur-md border border-white/30 rounded-2xl p-6 text-center text-white transition-all duration-300 hover:shadow-[0_8px_30px_rgba(0,0,0,0.4)] hover:scale-105"
            >
              <h3 className="text-xl font-semibold mb-2">{t.name}</h3>
              <p className="text-sm opacity-80">{t.location}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
