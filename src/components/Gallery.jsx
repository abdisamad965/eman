import { useState } from "react";

export default function Gallery() {
  const [selected, setSelected] = useState(null);

  const images = [
    "https://images.pexels.com/photos/3993449/pexels-photo-3993449.jpeg?auto=compress&cs=tinysrgb&w=1600", // hair styling
    "https://images.pexels.com/photos/3992873/pexels-photo-3992873.jpeg?auto=compress&cs=tinysrgb&w=1600", // nail art
    "https://images.pexels.com/photos/3993446/pexels-photo-3993446.jpeg?auto=compress&cs=tinysrgb&w=1600", // braiding
    "https://th.bing.com/th/id/OIP.N9CtbJN8Xf4ut7ZNNih1oAHaE8?w=264&h=180&c=7&r=0&o=7&pid=1.7&rm=3", // massage
  ];

  return (
    <section id="gallery" className="py-20 bg-gray-50">
      <div className="container mx-auto px-6 text-center">
        <h2 className="text-4xl font-bold text-gray-800 mb-12">Our Gallery</h2>

        {/* Gallery grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
          {images.map((img, i) => (
            <div
              key={i}
              className="relative cursor-pointer group"
              onClick={() => setSelected(img)}
            >
              <img
                src={img}
                alt={`Gallery ${i}`}
                className="w-full h-72 object-cover rounded-lg shadow-md transform group-hover:scale-105 transition-transform duration-300"
              />
              <div className="absolute inset-0 bg-black bg-opacity-30 opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-lg"></div>
            </div>
          ))}
        </div>
      </div>

      {/* Modal for large view */}
      {selected && (
        <div
          className="fixed inset-0 bg-black bg-opacity-80 flex items-center justify-center z-50"
          onClick={() => setSelected(null)}
        >
          <img
            src={selected}
            alt="Selected"
            className="max-w-[90%] max-h-[80%] rounded-lg shadow-lg"
          />
        </div>
      )}
    </section>
  );
}
