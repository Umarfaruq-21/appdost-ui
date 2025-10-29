import React, { useState } from "react";

const Contact = () => {
  const [showDetails, setShowDetails] = useState(false);

  return (
    <section
      id="contact"
      className="py-20 bg-white dark:bg-gray-900 text-center transition-all duration-500"
    >
      <h2 className="text-3xl font-bold mb-6 text-gray-800 dark:text-gray-100">
        Get in Touch
      </h2>
      <p className="text-gray-600 dark:text-gray-300 mb-8">
        Let’s build something great together!
      </p>

      {/* Toggle Button */}
      <button
        onClick={() => setShowDetails(!showDetails)}
        className="bg-blue-600 text-white px-6 py-3 rounded-full hover:bg-blue-700 transition"
      >
        {showDetails ? "Hide Details" : "Contact Us"}
      </button>

      {/* Contact Details Section */}
      {showDetails && (
        <div className="mt-8 bg-gray-100 dark:bg-gray-800 p-6 rounded-2xl shadow max-w-md mx-auto">
          <p className="text-gray-700 dark:text-gray-300 mb-2">
            📞 <span className="font-semibold">+91 98765 43210</span>
          </p>
          <p className="text-gray-700 dark:text-gray-300 mb-2">
            📧 <span className="font-semibold">contact@appdost.com</span>
          </p>
          <p className="text-gray-700 dark:text-gray-300">
            📍 Karnataka, India
          </p>
        </div>
      )}
    </section>
  );
};

export default Contact;
