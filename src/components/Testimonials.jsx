import React from "react";

const Testimonials = () => {
  const reviews = [
    { name: "Riya Sharma", text: "Loved the smooth UI and dark mode!" },
    { name: "Karan Patel", text: "Clean, fast and responsive — great job!" },
    { name: "Ananya Rao", text: "Feels more modern than the official AppDost site!" },
  ];

  return (
    <section id="testimonials" className="py-20 bg-gray-50 dark:bg-gray-900 text-center">
      <h2 className="text-3xl font-bold mb-10 text-gray-800 dark:text-gray-100">
        What People Say
      </h2>
      <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
        {reviews.map((r, i) => (
          <div
            key={i}
            className="bg-white dark:bg-gray-800 p-6 rounded-2xl shadow hover:shadow-lg transition"
          >
            <p className="text-gray-600 dark:text-gray-300 mb-4 italic">“{r.text}”</p>
            <h3 className="font-semibold text-gray-800 dark:text-gray-200">— {r.name}</h3>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Testimonials;
