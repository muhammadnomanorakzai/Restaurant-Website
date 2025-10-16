import React from "react";
import user1 from "../../assets/images/Ellipse 19.png";
import user2 from "../../assets/images/Image.png";
import user3 from "../../assets/images/Image (1).png";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faStar, faQuoteLeft } from "@fortawesome/free-solid-svg-icons";
import "./CustomerTestimonials.css";

function CustomerTestimonials() {
  const testimonials = [
    {
      quote: "The best restaurant",
      text: "Absolutely loved the experience! The food was delicious, and the delivery was faster than expected.",
      name: "Sarah Johnson",
      role: "Food Blogger, New York",
      image: user1,
      rating: 5,
    },
    {
      quote: "One of a kind restaurant",
      text: "Exceptional service and amazing flavors. Definitely my go-to place for quick meals.",
      name: "Michael Lee",
      role: "Chef, San Francisco",
      image: user2,
      rating: 5,
    },
    {
      quote: "Incredible experience”",
      text: "From ordering to delivery, everything was seamless. Highly recommended for all food lovers!",
      name: "Emma Davis",
      role: "Entrepreneur, Chicago",
      image: user3,
      rating: 4,
    },
  ];

  return (
    <section className="bg-gradient-to-br from-orange-50 via-amber-50 to-yellow-50 py-20 px-6 md:px-12 lg:px-16 relative overflow-hidden">
      {/* Background Decorations */}
      <div className="absolute top-10 left-10 w-20 h-20 bg-orange-200 rounded-full opacity-20"></div>
      <div className="absolute bottom-10 right-10 w-32 h-32 bg-amber-200 rounded-full opacity-20"></div>
      <div className="absolute top-1/2 left-1/4 w-16 h-16 bg-yellow-200 rounded-full opacity-30"></div>

      <div className="max-w-7xl mx-auto relative z-10">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-gray-800 mb-6">
            What Our <span className="text-orange-500">Customers Say</span>
          </h2>
        </div>

        <div className="Testimonial-card grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
          {testimonials.map((testimonial, index) => (
            <div
              key={index}
              className="group relative bg-white rounded-3xl p-8 transition-all duration-500 hover:-translate-y-4 hover:shadow-2xl border border-orange-100 flex flex-col h-full">
              {/* <div className="absolute -top-4 -left-4 w-12 h-12 bg-orange-500 rounded-2xl flex items-center justify-center shadow-lg">
                <FontAwesomeIcon
                  icon={faQuoteLeft}
                  className="text-white text-lg"
                />
              </div> */}

              <div className="flex justify-center mb-6">
                {[...Array(5)].map((_, starIndex) => (
                  <FontAwesomeIcon
                    key={starIndex}
                    icon={faStar}
                    className={`text-lg ${
                      starIndex < testimonial.rating
                        ? "text-yellow-400"
                        : "text-gray-300"
                    }`}
                  />
                ))}
              </div>

              {/* Quote */}
              <h3 className="text-2xl font-bold text-gray-800 mb-6 text-center">
                {testimonial.quote}
              </h3>

              {/* Text */}
              <p className="text-gray-600 text-lg leading-relaxed mb-8 flex-grow">
                {testimonial.text}
              </p>

              {/* Profile Section */}
              <div className="flex items-center justify-center space-x-4 pt-6 border-t border-orange-100">
                <div className="relative">
                  <img
                    src={testimonial.image}
                    alt={testimonial.name}
                    className="w-16 h-16 rounded-full object-cover border-4 border-orange-200 shadow-md group-hover:border-orange-400 transition-colors duration-300"
                  />
                  <div className="absolute -bottom-1 -right-1 w-6 h-6 bg-green-500 rounded-full border-2 border-white"></div>
                </div>
                <div className="text-left">
                  <h4 className="text-lg font-semibold text-gray-800">
                    {testimonial.name}
                  </h4>
                  <p className="text-sm text-gray-500">{testimonial.role}</p>
                </div>
              </div>

              <div className="absolute inset-0 rounded-3xl border-2 border-orange-200 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"></div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default CustomerTestimonials;
