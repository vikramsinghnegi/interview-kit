import React from "react";
import { Star } from "lucide-react";

const reviews = [
  {
    name: "Rohit Sharma",
    role: "Frontend Developer at TCS",
    review:
      "Ye interview kit ne literally meri life change kar di. JS + React dono crystal clear ho gaye!",
    rating: 5,
  },
  {
    name: "Priya Verma",
    role: "Placed at Cognizant",
    review:
      "Notes + questions itne practical the ki interview me 70% cheezein yahi se aayi. Totally worth it!",
    rating: 5,
  },
  {
    name: "Aman Gupta",
    role: "Frontend Intern",
    review:
      "Best structured content! Machine coding & JS tricky questions ne bohot help ki.",
    rating: 5,
  },
];

const Reviews = () => {
  return (
    <section className="py-20 bg-gray-50">
      <div className="max-w-6xl mx-auto px-6">
        
        <h2 className="text-4xl font-extrabold text-center mb-12">
          Loved by <span className="text-purple-600">Thousands</span> ❤️
        </h2>

        <div className="grid md:grid-cols-3 gap-8">
          {reviews.map((item, index) => (
            <div
              key={index}
              className="bg-white p-6 rounded-2xl shadow-lg hover:shadow-2xl transition-all"
            >
              {/* Rating */}
              <div className="flex gap-1 mb-3">
                {[...Array(item.rating)].map((_, i) => (
                  <Star key={i} size={20} className="text-yellow-400 fill-yellow-400" />
                ))}
              </div>

              {/* Review text */}
              <p className="text-gray-700 leading-relaxed">“{item.review}”</p>

              {/* Author */}
              <div className="mt-4">
                <h4 className="text-lg font-semibold">{item.name}</h4>
                <p className="text-sm text-gray-500">{item.role}</p>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default Reviews;
