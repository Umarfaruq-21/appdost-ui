import { motion } from "framer-motion";

const features = [
  { title: "Fast Development", desc: "Quickly build and deploy modern apps with pre-built tools." },
  { title: "Smart UI Components", desc: "Reusable, elegant, and fully responsive components." },
  { title: "Seamless Integration", desc: "Easily connect with APIs and third-party platforms." },
];

export default function Features() {
  return (
    <section id="features" className="py-20 px-8 bg-gray-100 dark:bg-gray-800 mt-[-4px] transition">
      <h2 className="text-3xl font-bold text-center mb-12 text-gray-800 dark:text-gray-100">
        Our Features
      </h2>
      <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
        {features.map((f, i) => (
          <motion.div
            key={i}
            className="bg-white dark:bg-gray-900 p-6 rounded-2xl shadow hover:shadow-xl hover:-translate-y-1 transition"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.2 }}
          >
            <h3 className="text-xl font-semibold text-blue-600 mb-2">{f.title}</h3>
            <p className="text-gray-600 dark:text-gray-300">{f.desc}</p>
          </motion.div>
        ))}
      </div>
    </section> 
  );
}
