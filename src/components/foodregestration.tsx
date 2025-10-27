import React from "react";
import { ShoppingCart } from "lucide-react";

// ✅ Sample food images (replace with your real ones)
import veg1 from "../kod (1).jpg";
import veg2 from "../kod (1).jpg";
import nonveg1 from "../kod (1).jpg";
import nonveg2 from "../kod (1).jpg";

const FoodPage = () => {
  const foods = [
    {
      name: "Veg Thali",
      image: veg1,
      type: "Veg",
      amount: "₹120",
      description: "A delicious combination of local vegetables, rice, sambar, and dessert.",
    },
    {
      name: "Paneer Special Meal",
      image: veg2,
      type: "Veg",
      amount: "₹150",
      description: "Rich paneer curry served with rice, chapati, salad, and sweets.",
    },
    {
      name: "Chicken Biryani",
      image: nonveg1,
      type: "Non-Veg",
      amount: "₹180",
      description: "Fragrant and flavorful biryani cooked with tender chicken and spices.",
    },
    {
      name: "Fish Curry Meal",
      image: nonveg2,
      type: "Non-Veg",
      amount: "₹200",
      description: "Traditional Tulunadu-style fish curry with rice and accompaniments.",
    },
  ];

  return (
    <section className="py-20 bg-gradient-to-br from-yellow-50 to-red-50 min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-red-900 mb-4">
            Food Booking
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-red-700 to-yellow-600 mx-auto mb-6"></div>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Taste the authentic flavors of <span className="font-semibold text-red-700">Tulunadu</span> with our special event menu.
          </p>
        </div>

        {/* Food Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
          {foods.map((food, index) => (
            <div
              key={index}
              className="bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-2"
            >
              {/* Food Image */}
              <div className="relative h-56 overflow-hidden">
                <img
                  src={food.image}
                  alt={food.name}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
              </div>

              {/* Food Info */}
              <div className="p-6 text-center">
                <h3 className="text-xl font-bold text-red-900 mb-2">{food.name}</h3>
                <p className="text-gray-600 text-sm mb-3">{food.description}</p>

                {/* Price & Type */}
                <div className="flex justify-center items-center space-x-4 text-sm font-semibold mb-5">
                  <span className="bg-yellow-100 text-yellow-800 px-3 py-1 rounded-full">
                    💰 {food.amount}
                  </span>
                  <span
                    className={`px-3 py-1 rounded-full ${
                      food.type === "Veg"
                        ? "bg-green-100 text-green-800"
                        : "bg-red-100 text-red-800"
                    }`}
                  >
                    {food.type === "Veg" ? "🥗 Veg" : "🍗 Non-Veg"}
                  </span>
                </div>

                {/* Book Now Button */}
                <button className="inline-flex items-center space-x-2 bg-gradient-to-r from-red-700 to-yellow-700 text-white font-bold px-6 py-3 rounded-lg hover:from-red-600 hover:to-yellow-600 transform hover:scale-105 transition-all shadow-md">
                  <ShoppingCart className="w-5 h-5" />
                  <span>Book Now</span>
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FoodPage;
