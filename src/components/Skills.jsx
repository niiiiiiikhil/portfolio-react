import { motion } from "framer-motion";

const skills = [
  "Java",
  "Spring Boot",
  "REST APIs",
  "Angular",
  "React",
  "JavaScript",
  "TypeScript",
  "SQL",
  "Git & GitHub",
  "HTML",
  "CSS",
  "AWS (Basics)",
];

export default function Skills() {
  return (
    <section id="skills" className="max-w-6xl mx-auto text-center">
      <motion.h2
        initial={{ opacity: 0, y: -15 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
        className="text-3xl sm:text-4xl font-bold mb-6"
      >
        Skills
      </motion.h2>

      <p className="text-sm sm:text-base text-gray-400 mb-6">
        Tools and technologies I work with on a regular basis.
      </p>

      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4 sm:gap-6">
        {skills.map((skill, index) => (
          <motion.div
            key={skill}
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.3, delay: index * 0.03 }}
            className="bg-white/5 border border-white/10 rounded-xl py-3 sm:py-4 px-2 text-sm sm:text-base text-gray-100 shadow-md shadow-black/50"
          >
            {skill}
          </motion.div>
        ))}
      </div>
    </section>
  );
}
