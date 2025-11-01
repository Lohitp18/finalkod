import { Play, ArrowRight } from "lucide-react";
import kod2 from "../kod (1).mp4";
import kod4 from "../kod (2).mp4";
import kod6 from "../kod (3).mp4";
import kod8 from "../kod (4).mp4";

const VideosPreview = () => {
  const videos = [
    {
      src: kod2,
      title: "Kesarad Onji Dina 2024 Highlights",
      duration: "5:32",
      views: "10K",
      description: "Complete highlights from last year’s celebration",
    },
    {
      src: kod4,
      title: "Traditional Dance Performances",
      duration: "3:45",
      views: "8K",
      description: "Amazing cultural dance performances by students",
    },
    {
      src: kod6,
      title: "Behind The Scenes",
      duration: "4:18",
      views: "5K",
      description: "A glimpse into the preparation and organization",
    },
    {
      src: kod8,
      title: "Community Celebration Moments",
      duration: "2:57",
      views: "7K",
      description: "Fun-filled cultural and traditional activities",
    },
  ];

  return (
    <section id="videos" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-red-900 mb-4">
            Event Videos
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-red-700 to-yellow-600 mx-auto mb-6"></div>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Watch the vibrant moments and energy from our past celebrations
          </p>
        </div>

        {/* Video Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {videos.map((video, index) => (
            <div
              key={index}
              className="group bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-2"
            >
              <div className="relative aspect-video overflow-hidden bg-black">
                {/* Video Preview */}
                <video
                  src={video.src}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform"
                  muted
                  loop
                  autoPlay
                />
                {/* Overlay */}

                {/* Play Button */}
                
              </div>

              {/* Video Info */}
              
            </div>
          ))}
        </div>

        {/* CTA Section */}
        
      </div>
    </section>
  );
};

export default VideosPreview;
