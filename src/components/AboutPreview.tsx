import { Users, Heart, Sparkles } from 'lucide-react';

const AboutPreview = () => {
  return (
    <section id="about" className="py-20 bg-gradient-to-br from-yellow-50 to-red-50 text-center">
      <div className="max-w-4xl mx-auto px-6">
        <h2 className="text-4xl md:text-5xl font-extrabold text-red-900 mb-6">
          About Kesarad Onji Dina
        </h2>
        <div className="w-24 h-1 bg-gradient-to-r from-red-700 to-yellow-600 mx-auto mb-6"></div>
        <p className="text-lg text-gray-700 leading-relaxed">
          Kesarad Onji Dina is a vibrant cultural celebration of Tulunadu’s heritage, 
          honoring our farmers, traditions, and community spirit. 
          Organized by the Department of Information Science & Engineering and TechGeekz, 
          this event unites students and faculty in a joyful expression of gratitude to our roots. 
          It’s a day filled with color, music, and heartfelt connection to our land.
        </p>
      </div>
    </section>
  );
};

export default AboutPreview;

