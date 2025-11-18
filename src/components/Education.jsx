import { motion } from "framer-motion";

export default function Education() {
  return (
    <section id="education" className="max-w-5xl mx-auto text-center">
      <motion.h2
        initial={{ opacity: 0, y: -15 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
        className="text-3xl sm:text-4xl font-bold mb-6"
      >
        Education
      </motion.h2>

      <div className="space-y-4">
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.4 }}
          className="bg-white/5 border border-white/10 rounded-2xl p-5 sm:p-6 text-left shadow-md shadow-black/40"
        >
          <h3 className="text-lg sm:text-xl font-semibold text-white">
            Master of Science in Computer Science
          </h3>
          <p className="text-sm text-gray-400">Florida Atlantic University</p>
          <p className="text-xs sm:text-sm text-gray-400 mt-1">
            Focus on software development, deep learning, and information retrieval.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.4, delay: 0.1 }}
          className="bg-white/5 border border-white/10 rounded-2xl p-5 sm:p-6 text-left shadow-md shadow-black/40"
        >
          <h3 className="text-lg sm:text-xl font-semibold text-white">
            B.Tech in Information Technology
          </h3>
          <p className="text-sm text-gray-400">MLR Institute of Technology</p>
        </motion.div>
      </div>
    </section>
  );
}
