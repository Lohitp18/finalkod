import { Users, Heart, Sparkles } from 'lucide-react';

const AboutPreview = () => {
  const highlights = [
    {
      icon: Heart,
      title: 'Cultural Heritage',
      description: 'Celebrating the rich traditions and customs of Tulunadu region',
    },
    {
      icon: Users,
      title: 'Community Unity',
      description: 'Bringing together students and faculty in a spirit of togetherness',
    },
    {
      icon: Sparkles,
      title: 'Traditional Celebration',
      description: 'Honoring age-old practices with modern enthusiasm',
    },
  ];

  return (
    <section id="about" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-red-900 mb-4">
            About Kesarad Onji Dina
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-red-700 to-yellow-600 mx-auto mb-6"></div>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto leading-relaxed">
            Kesarad Onji Dina is an annual cultural celebration that honors the agricultural heritage
            and traditions of the Tulunadu region. This special day brings together the entire college
            community to celebrate our roots, traditions, and the bond we share with our land.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {highlights.map((item, index) => {
            const Icon = item.icon;
            return (
              <div
                key={index}
                className="group bg-gradient-to-br from-red-50 to-yellow-50 p-8 rounded-2xl hover:shadow-xl transition-all duration-300 hover:-translate-y-2"
              >
                <div className="w-16 h-16 bg-gradient-to-br from-red-700 to-yellow-600 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                  <Icon className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-xl font-bold text-red-900 mb-3">{item.title}</h3>
                <p className="text-gray-600 leading-relaxed">{item.description}</p>
              </div>
            );
          })}
        </div>

        <div className="mt-16 bg-gradient-to-br from-red-900 to-yellow-800 rounded-3xl p-8 md:p-12 text-white">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
            <div>
              <h3 className="text-3xl font-bold mb-4">The Significance</h3>
              <p className="text-gray-200 leading-relaxed mb-4">
                Kesarad symbolizes the fertile soil that sustains us, while Onji Dina marks a day of
                celebration and gratitude. This event is a beautiful blend of tradition and modernity,
                where students experience the cultural practices that have been passed down through generations.
              </p>
              <p className="text-gray-200 leading-relaxed">
                Through traditional activities, cultural performances, and community engagement, we keep
                our heritage alive while fostering unity among the college community.
              </p>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="bg-white bg-opacity-10 backdrop-blur-sm rounded-xl p-6 text-center">
                <p className="text-4xl font-bold text-yellow-400 mb-2">500+</p>
                <p className="text-sm text-gray-200">Participants</p>
              </div>
              <div className="bg-white bg-opacity-10 backdrop-blur-sm rounded-xl p-6 text-center">
                <p className="text-4xl font-bold text-yellow-400 mb-2">15+</p>
                <p className="text-sm text-gray-200">Activities</p>
              </div>
              <div className="bg-white bg-opacity-10 backdrop-blur-sm rounded-xl p-6 text-center">
                <p className="text-4xl font-bold text-yellow-400 mb-2">5</p>
                <p className="text-sm text-gray-200">Years Running</p>
              </div>
              <div className="bg-white bg-opacity-10 backdrop-blur-sm rounded-xl p-6 text-center">
                <p className="text-4xl font-bold text-yellow-400 mb-2">100%</p>
                <p className="text-sm text-gray-200">Cultural Fun</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutPreview;
