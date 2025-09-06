import { motion } from "framer-motion";

const services = [
  {
    title: "Web Design",
    desc: "Clean and modern UI design for websites.",
  },
  {
    title: "Frontend Development",
    desc: "Responsive, frontend using React & Tailwind.",
  },
  {
    title: "Visual Design",
    desc: "Designing eye-catching visuals for digital platforms and social media.",
  },
];

const Services = () => {
  return (
    <section className="bg-black/50 rounded-xl p-6">
      <div className="max-w-6xl mx-auto">
        <motion.h2
          className="text-3xl md:text-4xl font-bold text-center mb-12"
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
            viewport={{ once: false, amount: 0.3 }}
        >
          My <span className="text-indigo-500">Services</span>
        </motion.h2>

        <div className="grid md:grid-cols-3 gap-8">
          {services.map((service, idx) => (
            <motion.div
              key={idx}
              className="bg-gray-800 p-6 rounded-xl shadow-md hover:shadow-indigo-500/20 transition-all"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: idx * 0.2 }}
                  viewport={{ once: false, amount: 0.3 }}
            >
              <h3 className="text-xl font-semibold mb-2 text-indigo-400">{service.title}</h3>
              <p className="text-gray-300">{service.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
