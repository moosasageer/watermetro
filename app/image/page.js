export default function ImageGallery() {
  const images = [
    "watermetro01.avif", "watermetro02.avif", "watermetro03.avif",
    "watermetro1.avif", "watermetro2.avif", "watermetro3.avif",
    "watermetro4.avif", "watermetro5.avif", "watermetro6.avif",
    "watermetro04.avif", "watermetro05.avif", "watermetro06.avif",
    "watermetro7.avif", "watermetro8.avif", "watermetro9.avif",
  ];

  return (
    <section className="min-h-screen bg-gradient-to-br from-sky-50 via-white to-blue-50 py-16 px-4 md:px-12">
      <div className="max-w-6xl mx-auto text-center">
        {/* Heading */}
        <h2 className="text-4xl md:text-5xl font-extrabold text-blue-900 mb-4 drop-shadow">
          Kochi WaterMetro Gallery
        </h2>
        <p className="text-lg md:text-xl text-blue-700 font-medium mb-12">
          Explore breathtaking moments from the iconic Water Metro in Kochi
        </p>

        {/* Image Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8">
          {images.map((img, i) => (
            <div
              key={i}
              className="overflow-hidden rounded-xl shadow-lg border border-blue-100 bg-white transform transition duration-300 hover:scale-105 hover:shadow-2xl"
            >
              <img
                src={`/${img}`}
                alt={`WaterMetro ${i + 1}`}
                className="w-full h-60 object-cover transition-transform duration-500 hover:scale-110"
                loading="lazy"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
