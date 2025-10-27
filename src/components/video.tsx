import React from "react";

// ✅ Import all your videos
import kod2 from "../kod (1).mp4";
import kod4 from "../kod (2).mp4";
import kod6 from "../kod (3).mp4";
import kod8 from "../kod (4).mp4";

const FullVideoGallery = () => {
  // ✅ Array of videos
  const videos = [
    { src: kod2, title: "Dance Video", category: "Cultural" },
    { src: kod4, title: "Rice Planting Video", category: "Activity" },
    { src: kod6, title: "Attire Walk Video", category: "Cultural" },
    { src: kod8, title: "Feast Video", category: "Food" },
  ];

  return (
    <section className="py-20 bg-gradient-to-br from-gray-50 to-red-50 min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-red-900 mb-4">
            Event Video Gallery
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-red-700 to-yellow-600 mx-auto mb-6"></div>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Watch the highlights and best moments from our event
          </p>
        </div>

        {/* Video Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {videos.map((vid, index) => (
            <div
              key={index}
              className="relative rounded-xl overflow-hidden shadow-lg bg-black group"
            >
              <video
                src={vid.src}
                className="w-full h-64 object-cover group-hover:scale-105 transition-transform duration-500"
                autoPlay
                loop
                muted
                playsInline
              />
              <div className="absolute inset-0 bg-black bg-opacity-40 opacity-0 group-hover:opacity-100 transition-all duration-300 flex flex-col justify-end p-3 text-white">
                <h3 className="text-sm font-semibold">{vid.title}</h3>
                <p className="text-xs text-yellow-300">{vid.category}</p>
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

export default FullVideoGallery;
