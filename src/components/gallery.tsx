import React from "react";

// ✅ Import all your images
import kod1 from "../kod (1).jpg";
import kod3 from "../kod (2).jpg";
import kod5 from "../kod (3).jpg";
import kod7 from "../kod (4).jpg";
import kod9 from "../kod (5).jpg";

const FullGallery = () => {
  // ✅ Array of all images
  const images = [
    { src: kod1, title: "Traditional Dance Performance", category: "Cultural" },
    { src: kod3, title: "Rice Planting Activity", category: "Activity" },
    { src: kod5, title: "Traditional Attire", category: "Cultural" },
    { src: kod7, title: "Community Feast", category: "Food" },
    { src: kod9, title: "Rangoli Competition", category: "Competition" },
  ];

  return (
    <section className="py-20 bg-gradient-to-br from-gray-50 to-red-50 min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-red-900 mb-4">
            Full Event Photo Gallery
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-red-700 to-yellow-600 mx-auto mb-6"></div>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Relive every beautiful moment from our celebrations
          </p>
        </div>

        {/* Gallery Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
          {images.map((img, index) => (
            <div
              key={index}
              className="relative overflow-hidden rounded-xl shadow-md group"
            >
              <img
                src={img.src}
                alt={img.title}
                className="w-full h-64 object-cover transform group-hover:scale-110 transition duration-500"
              />
              <div className="absolute inset-0 bg-black bg-opacity-40 opacity-0 group-hover:opacity-100 transition duration-300 flex flex-col justify-end p-3 text-white">
                <h3 className="text-sm font-semibold">{img.title}</h3>
                <p className="text-xs text-yellow-300">{img.category}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Back Button */}
        <div className="text-center mt-12">
          <a
            href="/"
            className="inline-flex items-center space-x-2 bg-gradient-to-r from-red-700 to-yellow-700 text-white font-bold px-8 py-4 rounded-lg hover:from-red-600 hover:to-yellow-600 transform hover:scale-105 transition-all shadow-lg"
          >
            <span>Back to Home</span>
          </a>
        </div>
      </div>
    </section>
  );
};

export default FullGallery;
