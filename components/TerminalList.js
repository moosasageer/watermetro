import terminals from "@/data/terminals.json";

export default function TerminalList() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-blue-100 flex flex-col items-center py-10 px-4">
      <h1 className="text-3xl font-bold text-blue-800 mb-6 text-center">
        Kochi Water Metro Terminals
      </h1>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 w-full max-w-6xl">
        {terminals.data.map((terminal) => (
          <div
            key={terminal.id}
            className="bg-white shadow-md hover:shadow-lg transition-all p-6 rounded-2xl border border-blue-100"
          >
            <h2 className="text-xl font-semibold text-blue-700 mb-2">
              {terminal.name}
            </h2>
            <p className="text-gray-600 mb-4">{terminal.description}</p>
            <a
              href={terminal.mapLocation}
              target="_blank"
              rel="noopener noreferrer"
              className="text-blue-600 font-medium hover:underline"
            >
              📍 View on Google Maps
            </a>
          </div>
        ))}
      </div>
    </div>
  );
}
