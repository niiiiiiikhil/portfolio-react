import { motion } from "framer-motion";

export default function Hero() {
  return (
    <section
      id="hero"
      className="min-h-[80vh] flex flex-col justify-center items-center text-center"
    >
      <motion.h1
        initial={{ opacity: 0, y: -40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="text-4xl sm:text-5xl md:text-7xl font-bold mb-4 leading-tight"
      >
        Hi, I'm <span className="text-[#3A86FF]">Nikhil</span>
      </motion.h1>

      <motion.p
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1 }}
        className="text-base sm:text-lg md:text-2xl text-gray-300 max-w-2xl mx-auto"
      >
        Software Developer specializing in Java, Spring Boot, Angular, and
        building modern full-stack web applications.
      </motion.p>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.1 }}
        className="mt-8 flex flex-wrap gap-4 justify-center"
      >
        <a
          href="#projects"
          className="bg-[#3A86FF] hover:bg-[#00A6FB] transition px-6 py-3 rounded-xl text-sm sm:text-base shadow-lg shadow-blue-600/30"
        >
          View My Work
        </a>
        <a
          href="#contact"
          className="border border-[#3A86FF] hover:bg-[#1E2A78] transition px-6 py-3 rounded-xl text-sm sm:text-base text-[#3A86FF]"
        >
          Contact Me
        </a>
      </motion.div>
    </section>
  );
}
