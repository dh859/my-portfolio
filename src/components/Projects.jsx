import { motion } from "framer-motion";

import project1 from "../assets/project-1.png";
import project2 from "../assets/port2.jpg";
import project3 from "../assets/port.jpg";

const projects = [
  { title: "Data Dealer-A business tool", image: project1, link: "#" },
  { title: "Yanam-Vehicle details website", image: project2, link: "#" },
  { title: "Calculator Hub App", image: project3, link: "#" },
];

const Projects = () => {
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
          Featured <span className="text-indigo-500">Projects</span>
        </motion.h2>

        <div className="grid md:grid-cols-3 gap-8">
          {projects.map((project, idx) => (
            <motion.a
              key={idx}
              href={project.link}
              target="_blank"
              rel="noopener noreferrer"
              className="block rounded-lg overflow-hidden hover:scale-[1.03] transition-transform duration-300"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: idx * 0.2 }}
              viewport={{ once: false, amount: 0.3 }}
            >
              <img
                src={project.image}
                alt={project.title}
                className="w-full h-64 object-cover"
              />
              <div className="bg-gray-800 p-4">
                <h3 className="text-lg font-semibold text-indigo-400">
                  {project.title}
                </h3>
              </div>
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
