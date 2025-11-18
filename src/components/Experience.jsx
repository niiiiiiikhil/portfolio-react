import { motion } from "framer-motion";

export default function Experience() {
  return (
    <section id="experience" className="max-w-5xl mx-auto text-center">
      <motion.h2
        initial={{ opacity: 0, y: -15 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
        className="text-3xl sm:text-4xl font-bold mb-6"
      >
        Experience
      </motion.h2>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
        className="bg-white/5 border border-white/10 rounded-2xl p-5 sm:p-6 text-left shadow-lg shadow-black/40"
      >
        <h3 className="text-lg sm:text-xl font-semibold text-white mb-1">
          Java Full Stack Developer (Hypothetical)
        </h3>
        <p className="text-xs sm:text-sm text-gray-400 mb-3">
          Worked on building REST APIs with Spring Boot, integrating them with
          Angular frontends, and deploying to cloud-like environments.
        </p>
        <ul className="list-disc list-inside text-sm sm:text-base text-gray-300 space-y-1">
          <li>Built and consumed REST APIs using Spring Boot.</li>
          <li>Implemented authentication, basic form validation, and dashboards.</li>
          <li>Worked with Git, branching, and code reviews in a team setting.</li>
        </ul>
      </motion.div>
    </section>
  );
}
