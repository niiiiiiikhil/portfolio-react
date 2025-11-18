import { motion } from "framer-motion";

const projects = [
  {
    title: "Students Live Behavior Monitoring",
    description:
      "Real-time student behavior detection system for online classes using YOLOv3, OpenCV, and MediaPipe.",
    tech: ["YOLOv3", "OpenCV", "MediaPipe", "Python"],
  },
  {
    title: "Handwritten Digit Recognition",
    description:
      "Machine learning based handwritten digit classifier using models like KNN and Neural Networks.",
    tech: ["Python", "Scikit-learn", "NumPy"],
  },
];

export default function Projects() {
  return (
    <section id="projects" className="max-w-6xl mx-auto text-center">
      <motion.h2
        initial={{ opacity: 0, y: -15 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
        className="text-3xl sm:text-4xl font-bold mb-6"
      >
        Projects
      </motion.h2>

      <p className="text-sm sm:text-base text-gray-400 mb-6">
        A snapshot of some work I&apos;ve done during my academics and
        personal learning.
      </p>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 sm:gap-8">
        {projects.map((project, index) => (
          <motion.div
            key={project.title}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
            className="bg-white/5 border border-white/10 rounded-2xl p-5 sm:p-6 text-left shadow-lg shadow-black/40"
          >
            <h3 className="text-lg sm:text-xl font-semibold mb-2 text-white">
              {project.title}
            </h3>
            <p className="text-sm sm:text-base text-gray-300 mb-3">
              {project.description}
            </p>
            <div className="flex flex-wrap gap-2 mt-2">
              {project.tech.map((t) => (
                <span
                  key={t}
                  className="text-xs sm:text-[13px] px-3 py-1 rounded-full bg-[#3A86FF]/15 text-[#3A86FF] border border-[#3A86FF]/40"
                >
                  {t}
                </span>
              ))}
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
