import React from 'react';
import { Star } from 'lucide-react';

const testimonials = [
  {
    text: "An absolutely magical experience! The sunrise trek was unforgettable, and the hospitality was exceptional. A true hidden gem.",
    author: "Jane Doe",
  },
  {
    text: "The perfect getaway from city life. The serene environment, beautiful nature trails, and delicious food made for a memorable trip.",
    author: "John Smith",
  },
  {
    text: "Our corporate retreat was a huge success. The team-building activities were great, and the peaceful setting was ideal for us to unwind.",
    author: "Emily White",
  },
];

const Testimonials = () => {
  return (
    <section className="bg-gray-100 py-12 md:py-24">
      <div className="container mx-auto px-4 text-center">
        <h2 className="text-sm text-gray-500 font-bold uppercase tracking-widest mb-2">
          WHAT OUR GUESTS SAY
        </h2>
        <h3 className="text-3xl md:text-4xl font-bold text-gray-800 mb-12">
          Customer Reviews
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <div key={index} className="bg-white p-8 rounded-lg shadow-md transition-transform transform hover:scale-105">
              <div className="flex justify-center mb-4 text-yellow-500">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} fill="currentColor" strokeWidth={0} className="w-6 h-6" />
                ))}
              </div>
              <p className="text-gray-600 italic mb-4">"{testimonial.text}"</p>
              <p className="font-bold text-gray-800">- {testimonial.author}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
