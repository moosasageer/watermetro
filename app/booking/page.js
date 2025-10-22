"use client";

export default function Booking() {
  const handleSubmit = (e) => {
    e.preventDefault();
    alert("🎉 Booking Confirmed!");
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-600 via-cyan-500 to-teal-400 flex items-center justify-center px-4 py-8 relative overflow-hidden">
      {/* Animated Background Elements */}
      <div className="absolute w-96 h-96 bg-white/10 rounded-full blur-3xl -top-20 -left-20 animate-pulse"></div>
      <div className="absolute w-96 h-96 bg-white/10 rounded-full blur-3xl -bottom-20 -right-20 animate-pulse" style={{ animationDelay: '2s' }}></div>
      <div className="absolute w-64 h-64 bg-white/5 rounded-full blur-2xl top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2"></div>

      {/* Main Card */}
      <div className="relative z-10 w-full max-w-md">
        {/* Header Section */}
        <div className="text-center mb-6">
          <div className="inline-flex items-center justify-center w-20 h-20 bg-white/20 backdrop-blur-lg rounded-full mb-4 shadow-lg border border-white/30">
            <span className="text-4xl">🚢</span>
          </div>
          <h1 className="text-4xl font-bold text-white mb-2 drop-shadow-lg">
            WaterMetro
          </h1>
          <p className="text-white/90 text-sm">Book your journey across the waters</p>
        </div>

        {/* Form Card */}
        <div className="bg-white/95 backdrop-blur-xl rounded-3xl shadow-2xl p-8 border border-white/50">
          <h2 className="text-2xl font-bold text-gray-800 mb-6 text-center">
            Reserve Your Seat
          </h2>

          <form onSubmit={handleSubmit} className="space-y-4">
            {/* Full Name */}
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                Full Name
              </label>
              <input
                type="text"
                placeholder="Enter your full name"
                required
                className="w-full bg-gray-50 border-2 border-gray-200 rounded-xl px-4 py-3 text-gray-800 focus:border-cyan-500 focus:bg-white focus:ring-2 focus:ring-cyan-200 outline-none transition-all"
              />
            </div>

            {/* Phone Number */}
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                Phone Number
              </label>
              <input
                type="tel"
                placeholder="Enter your phone number"
                required
                className="w-full bg-gray-50 border-2 border-gray-200 rounded-xl px-4 py-3 text-gray-800 focus:border-cyan-500 focus:bg-white focus:ring-2 focus:ring-cyan-200 outline-none transition-all"
              />
            </div>

            {/* Email */}
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                Email Address
              </label>
              <input
                type="email"
                placeholder="example@gmail.com"
                required
                className="w-full bg-gray-50 border-2 border-gray-200 rounded-xl px-4 py-3 text-gray-800 focus:border-cyan-500 focus:bg-white focus:ring-2 focus:ring-cyan-200 outline-none transition-all"
              />
            </div>

            {/* Number of Passengers */}
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                Number of Passengers
              </label>
              <input
                type="number"
                placeholder="Number of Passengers"
                min="1"
                max="10"
                required
                className="w-full bg-gray-50 border-2 border-gray-200 rounded-xl px-4 py-3 text-gray-800 focus:border-cyan-500 focus:bg-white focus:ring-2 focus:ring-cyan-200 outline-none transition-all"
              />
            </div>

            {/* Date and Time */}
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Date
                </label>
                <input
                  type="date"
                  required
                  min={new Date().toISOString().split("T")[0]}
                  className="w-full bg-gray-50 border-2 border-gray-200 rounded-xl px-4 py-3 text-gray-800 focus:border-cyan-500 focus:bg-white focus:ring-2 focus:ring-cyan-200 outline-none transition-all"
                />
              </div>
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Time
                </label>
                <input
                  type="time"
                  required
                  className="w-full bg-gray-50 border-2 border-gray-200 rounded-xl px-4 py-3 text-gray-800 focus:border-cyan-500 focus:bg-white focus:ring-2 focus:ring-cyan-200 outline-none transition-all"
                />
              </div>
            </div>

            {/* Route Selection */}
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                Select Route
              </label>
              <select
                required
                className="w-full bg-gray-50 border-2 border-gray-200 rounded-xl px-4 py-3 text-gray-800 focus:border-cyan-500 focus:bg-white focus:ring-2 focus:ring-cyan-200 outline-none transition-all cursor-pointer"
              >
                <option value="">Choose your route</option>
                <option value="route1">🚢 Vytilla - Kakkanad • ₹40</option>
                <option value="route2">🚢 High Court - Vypin • ₹20</option>
                <option value="route3">🚢 Fort Kochi - Bolgatty • ₹30</option>
              </select>
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              className="w-full bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-600 hover:to-blue-700 text-white font-bold py-4 rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105 active:scale-95 mt-6"
            >
              <span className="flex items-center justify-center gap-2">
                <span>Confirm Booking</span>
                <span>→</span>
              </span>
            </button>
          </form>

          {/* Footer Note */}
          <p className="text-center text-xs text-gray-500 mt-4">
            🔒 Your information is secure and encrypted
          </p>
        </div>

        {/* Bottom Info */}
        <div className="mt-6 text-center">
          <p className="text-white/80 text-sm">
            Need help? Contact support at{" "}
            <span className="font-semibold">support@watermetro.in</span>
          </p>
        </div>
      </div>
    </div>
  );
}