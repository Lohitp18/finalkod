import React from "react";

const Header = () => {
  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-gradient-to-b from-black/90 to-amber-950/90 shadow-md">
      <div className="flex flex-col justify-center items-center h-28 sm:h-36 text-center select-none leading-tight">
        
        {/* Main Title - AVANI */}
        <h1 className="text-5xl sm:text-7xl font-extrabold italic tracking-[0.25em] text-orange-700 drop-shadow-[3px_4px_2px_rgba(0,0,0,0.6)] font-[Anton] uppercase scale-y-110">
          AVANI
        </h1>

        {/* Subtitle - KESARAD ONJI DINA */}
        <span className="text-2xl sm:text-3xl font-bold italic text-orange-600 drop-shadow-[2px_3px_2px_rgba(0,0,0,0.6)] font-[Anton] tracking-widest uppercase mt-1 scale-y-105">
          KESARAD ONJI DINA
        </span>
      </div>
    </header>
  );
};

export default Header;
