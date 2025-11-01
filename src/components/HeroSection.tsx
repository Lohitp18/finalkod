import { ArrowRight, Calendar, MapPin } from "lucide-react";
import hero from "../hero.png";
import { useEffect } from "react";

const HeroSection = () => {
  useEffect(() => {
    const link = document.createElement("link");
    link.href =
      "https://fonts.googleapis.com/css2?family=Bangers&family=Rock+Salt&family=Poppins:wght@400;500;600&display=swap";
    link.rel = "stylesheet";
    document.head.appendChild(link);
  }, []);

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center bg-cover bg-center bg-no-repeat pt-36"
      style={{ backgroundImage: `url(${hero})` }}
    >
      {/* Overlay */}
      <div className="absolute inset-0 bg-black bg-opacity-70"></div>

      {/* Content */}
      <div className="relative z-10 text-center text-white max-w-6xl px-6">
        <div className="space-y-6">

          {/* Top Tag */}
          <h3 className="text-sm md:text-base uppercase tracking-widest text-yellow-200 font-[Poppins]">
            Department of Information Science & Engineering
          </h3>

          {/* TechGeekz Text */}
          <h2
            className="text-4xl md:text-5xl font-[Rock_Salt] text-[#00BFFF] drop-shadow-[0_0_12px_#00BFFF] tracking-wider"
          >
            TECHGEEKZ presents
          </h2>

          {/* Event Title */}
          <h1
            className="text-6xl md:text-8xl font-[Bangers] text-[#8B3A0E] drop-shadow-[3px_3px_0px_#000] tracking-wide"
          >
            KESARAD ONJI DINA
          </h1>

          {/* Year */}
          <p
            className="text-5xl md:text-6xl font-[Bangers] text-[#8B3A0E] drop-shadow-[3px_3px_0px_#000]"
          >
            2025
          </p>

          {/* Date */}
          <p className="text-lg md:text-xl text-[#E6E6E6] uppercase font-[Poppins] tracking-wider mt-4">
            9<sup>th</sup> November 2025 | URKI CROSS MIJAR
          </p>

          {/* Buttons */}
          <div className="pt-10 flex flex-col sm:flex-row justify-center items-center gap-6">
            <a
              href="/ev"
              className="inline-flex items-center space-x-2 bg-[#8B3A0E] text-white font-bold px-10 py-4 rounded-lg hover:bg-[#A44E17] transform hover:scale-105 transition-all shadow-xl font-[Poppins]"
            >
              <span>Event Registeration</span>
              <ArrowRight className="w-5 h-5" />
            </a>

            <a
              href="/fo"
              className="inline-flex items-center space-x-2 bg-[#00BFFF] text-black font-bold px-10 py-4 rounded-lg hover:bg-[#33CCFF] transform hover:scale-105 transition-all shadow-xl font-[Poppins]"
            >
              <span>Food Booking </span>
              <ArrowRight className="w-5 h-5" />
            </a>
          </div>

          {/* Organizers */}
          <div className="pt-12 text-sm sm:text-base font-[Poppins] flex flex-wrap justify-center gap-x-8 gap-y-2 text-center font-extrabold text-white">
  <p>Mr. Lohit Patgar – Forum President</p>
  <p>Mr. Pradeep Nayak – Faculty Co-ordinator</p>
  <p>Dr. Ravindra B V – Head of the Department</p>
</div>
</div>
      </div>
    </section>
  );
};

export default HeroSection;
