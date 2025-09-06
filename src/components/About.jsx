import { motion } from "framer-motion";
import img from '../assets/port2.jpg';

const About = () => {
  return (
    <section className="text-white py-20 px-4 md:px-10">
      <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-12 items-center">
        {/* Text Section */}
        <motion.div
          initial={{ opacity: 0, x: -40 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
              viewport={{ once: false, amount: 0.3 }}
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            About <span className="text-indigo-500">Me</span>
          </h2>
          <p className="text-gray-300 leading-relaxed">
            I'm Dhruv Rathore, a passionate front-end developer focused on building smooth,
            modern websites that combine creativity and performance. I love bringing ideas
            to life with code, motion, and design.
          </p>

          <div className="mt-6 space-y-2 text-gray-400">
            <p>💻 Tech Stack: React, Tailwind, Java Script</p>
            <p>🚀 Goal: Build fast, beautiful web experiences</p>
            <p>🎯 Vision: Design meets performance</p>
          </div>
        </motion.div>

        {/* Image Section */}
        <motion.div
          initial={{ opacity: 0, x: 40 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
            viewport={{ once: false, amount: 0.3 }}
          className="flex justify-center"
        >
          <img
            src={img}
            alt="Dhruv Rathore"
            className="w-60 h-60 md:w-72 md:h-72 object-cover rounded-2xl shadow-lg border-2 border-black-600"
          />
        </motion.div>
      </div>
    </section>
  );
};

export default About;
