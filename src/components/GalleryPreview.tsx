import { Image as ImageIcon, ArrowRight } from "lucide-react";
import { useState } from "react";

// ✅ Image Imports Only
import kod1 from "../kod (1).jpg";
import kod3 from "../kod (2).jpg";
import kod5 from "../kod (3).jpg";
import kod7 from "../kod (4).jpg";
import kod9 from "../kod (5).jpg";

const GalleryPreview = () => {
  const [activeIndex, setActiveIndex] = useState(0);

  // ✅ Only images in the gallery
  const galleryImages = [
    {
      src: kod1,
      title: "Traditional Dance Performance",
      description: "Students performing Yakshagana",
      category: "Cultural",
    },
    {
      src: kod3,
      title: "Rice Planting Activity",
      description: "Experiencing agricultural traditions",
      category: "Activity",
    },
    {
      src: kod5,
      title: "Traditional Attire",
      description: "Students in Tulunadu traditional dress",
      category: "Cultural",
    },
    {
      src: kod7,
      title: "Community Feast",
      description: "Enjoying traditional cuisine together",
      category: "Food",
    },
    {
      src: kod9,
      title: "Rangoli Competition",
      description: "Beautiful traditional art displays",
      category: "Competition",
    },
  ];

  const activeItem = galleryImages[activeIndex];

  return (
    <section id="gallery" className="py-20 bg-gradient-to-br from-gray-50 to-red-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-red-900 mb-4">
            Event Gallery
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-red-700 to-yellow-600 mx-auto mb-6"></div>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Relive the memorable moments from our celebrations
          </p>
        </div>

        {/* Active Preview */}
        <div className="relative mb-12">
          <div className="relative h-96 bg-gray-200 rounded-3xl overflow-hidden group">
            <img
              src={activeItem.src}
              alt={activeItem.title}
              className="w-full h-full object-cover"
            />

            {/* Overlay Info */}
            <div className="absolute inset-0 bg-black bg-opacity-30 flex flex-col items-center justify-center text-center text-white">
              <h3 className="text-2xl font-bold">{activeItem.title}</h3>
              <p className="text-sm mt-2">{activeItem.description}</p>
              <span className="mt-3 px-4 py-1 bg-red-700 rounded-full text-sm">
                {activeItem.category}
              </span>
            </div>
          </div>

          {/* Dots Navigation */}
          <div className="absolute -bottom-6 left-1/2 transform -translate-x-1/2 flex space-x-2">
            {galleryImages.map((_, index) => (
              <button
                key={index}
                onClick={() => setActiveIndex(index)}
                className={`w-3 h-3 rounded-full transition-all ${
                  index === activeIndex
                    ? "bg-red-700 w-8"
                    : "bg-gray-300 hover:bg-gray-400"
                }`}
              />
            ))}
          </div>
        </div>

        {/* Thumbnail Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4 mt-12">
          {galleryImages.map((item, index) => (
            <button
              key={index}
              onClick={() => setActiveIndex(index)}
              className={`relative aspect-square rounded-xl overflow-hidden group ${
                index === activeIndex ? "ring-4 ring-red-700" : ""
              }`}
            >
              <img
                src={item.src}
                alt={item.title}
                className="w-full h-full object-cover group-hover:scale-110 transition-transform"
              />
            </button>
          ))}
        </div>

        {/* Full Gallery Button */}
        <div className="text-center mt-12">
          <a
            href='/gallery'
            className="inline-flex items-center space-x-2 bg-gradient-to-r from-red-700 to-yellow-700 text-white font-bold px-8 py-4 rounded-lg hover:from-red-600 hover:to-yellow-600 transform hover:scale-105 transition-all shadow-lg"
          >
            <span>View Full Gallery</span>
            <ArrowRight className="w-5 h-5" />
          </a>
        </div>
      </div>
    </section>
  );
};

export default GalleryPreview;
