// src/components/Skills.jsx
import { motion } from 'framer-motion';
import { Code, BrainCircuit, Brain , Cpu, Layers } from 'lucide-react';

const skills = [
  { name: 'HTML', icon: <Code /> },
  { name: 'CSS / Tailwind', icon: <Layers /> },
  { name: 'JavaScript', icon: <Code /> },
  { name: 'React.js', icon: <Cpu /> },
  { name: 'Node.js', icon: <Code /> },
  { name: 'Problem Solving (DSA)', icon: <BrainCircuit /> },
  { name: 'AI Tools & Integration', icon: <Brain /> }

];

const Skills = () => {
  return (
    <section className="text-white py-20 px-4 md:px-10" id="skills">
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        viewport={{ once: true }}
        className="max-w-5xl mx-auto text-white"
      >
        <h2 className="text-3xl font-bold text-primary mb-8 text-center">My Skills</h2>
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-6">
          {skills.map((skill, index) => (
            <motion.div
              key={index}
              className="bg-gray-800 p-4 rounded-lg text-center hover:bg-gray-700 transition"
              whileHover={{ scale: 1.05 }}
            >
              <div className="flex justify-center mb-2 text-primary text-2xl">{skill.icon}</div>
              <h4 className="text-lg font-semibold">{skill.name}</h4>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </section>
  );
};

export default Skills;
