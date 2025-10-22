import newsData from "@/data/news.json";

export default function NewsList() {
  return (
    <div className="grid gap-8 mt-8 px-6 md:px-10 lg:px-16">
      {newsData.data.map((news) => (
        <div
          key={news.id}
          className="p-6 
                     bg-transparent 
                     border border-white/20 
                     rounded-2xl 
                     transition-all 
                     duration-300 
                     hover:shadow-[0_8px_30px_rgba(0,0,0,0.4)] 
                     hover:scale-105"
        >
          {/* --- News Title --- */}
          <h2 className="text-2xl font-semibold text-white mb-2 drop-shadow-[0_2px_4px_rgba(0,0,0,0.4)]">
            {news.title}
          </h2>

          {/* --- Short Description --- */}
          <p className="text-white/90 mb-3 drop-shadow-[0_1px_3px_rgba(0,0,0,0.4)]">
            {news.shortDescription}
          </p>

          {/* --- Author Name (if exists) --- */}
          {news.AuthorName && (
            <p className="text-sm text-white/70">
              By {news.AuthorName}
            </p>
          )}

          {/* --- Publish Date --- */}
          <p className="text-xs text-white/60 mt-2">
            Published: {new Date(news.publishedAt).toLocaleDateString()}
          </p>
        </div>
      ))}
    </div>
  );
}
