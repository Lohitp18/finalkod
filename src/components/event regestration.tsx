import React from "react";
import { ArrowRight } from "lucide-react";

// ✅ Sample event images
import event1 from "../kod (1).jpg";
import event2 from "../kod (1).jpg";
import event3 from "../kod (1).jpg";
import event4 from "../kod (1).jpg";

const EventsPage = () => {
  const events = [
    {
      name: "Traditional Dance",
      image: event1,
      type: "Group",
      amount: "₹200",
      description: "A mesmerizing group performance celebrating Tulunadu culture.",
    },
    {
      name: "Solo Singing",
      image: event2,
      type: "Solo",
      amount: "₹100",
      description: "Showcase your singing talent with traditional or folk songs.",
    },
    {
      name: "Cooking Competition",
      image: event3,
      type: "Duo",
      amount: "₹150",
      description: "Prepare traditional dishes in pairs using local ingredients.",
    },
    {
      name: "Rangoli Art",
      image: event4,
      type: "Solo",
      amount: "₹100",
      description: "Express creativity through vibrant traditional Rangolis.",
    },
  ];

  return (
    <section className="py-20 bg-gradient-to-br from-gray-50 to-red-50 min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-red-900 mb-4">
            Event Lineup
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-red-700 to-yellow-600 mx-auto mb-6"></div>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Explore all the events happening at <span className="font-semibold text-red-700">Kesarad Onji Dina</span>.
          </p>
        </div>

        {/* Event Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
          {events.map((event, index) => (
            <div
              key={index}
              className="bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-2"
            >
              {/* Image */}
              <div className="relative h-56 overflow-hidden">
                <img
                  src={event.image}
                  alt={event.name}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
              </div>

              {/* Content */}
              <div className="p-6 text-center">
                <h3 className="text-xl font-bold text-red-900 mb-2">{event.name}</h3>
                <p className="text-gray-600 text-sm mb-3">{event.description}</p>

                {/* Amount & Type */}
                <div className="flex justify-center items-center space-x-4 text-sm font-semibold mb-5">
                  <span className="bg-yellow-100 text-yellow-800 px-3 py-1 rounded-full">
                    💰 {event.amount}
                  </span>
                  <span className="bg-red-100 text-red-800 px-3 py-1 rounded-full">
                    👥 {event.type}
                  </span>
                </div>

                {/* Register Button */}
                <button className="inline-flex items-center space-x-2 bg-gradient-to-r from-red-700 to-yellow-700 text-white font-bold px-6 py-3 rounded-lg hover:from-red-600 hover:to-yellow-600 transform hover:scale-105 transition-all shadow-md">
                  <span>Register</span>
                  <ArrowRight className="w-5 h-5" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default EventsPage;
