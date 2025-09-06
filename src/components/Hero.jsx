import { motion } from "framer-motion";

const Hero = () => {
  return (
    <section className="min-h-screen flex items-center justify-center px-6 md:px-10 text-white">
      <div className="max-w-4xl text-center space-y-6">
        <motion.h1
          className="text-4xl md:text-6xl font-bold"
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
        >
          Hi, I’m <span className="text-indigo-500">Dhruv Rathore</span>
        </motion.h1>

        <motion.p
          className="text-lg md:text-xl text-gray-300"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          viewport={{ once: false, amount: 0.3 }}
          transition={{ delay: 0.5, duration: 1 }}
        >
          Creative Frontend Developer & AI Enthusiast — Building Future-Ready Interfaces with AI.
        </motion.p>

        <motion.a
          href="#projects"
          className="inline-block mt-6 px-6 py-3 bg-indigo-600 hover:bg-indigo-700 rounded-xl text-white font-medium transition-all duration-300"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          viewport={{ once: false, amount: 0.3 }}
          transition={{ delay: 1, duration: 1 }}
        >
          View My Work
        </motion.a>
      </div>
    </section>
  );
};

export default Hero;
