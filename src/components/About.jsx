import { motion } from "framer-motion";

export default function About() {
  return (
    <section id="about" className="max-w-4xl mx-auto text-center">
      <motion.h2
        initial={{ opacity: 0, y: -15 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
        className="text-3xl sm:text-4xl font-bold mb-6"
      >
        About Me
      </motion.h2>

      <motion.p
        initial={{ opacity: 0, y: 15 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="text-sm sm:text-base text-gray-300 leading-relaxed"
      >
        I recently completed my Master&apos;s in Computer Science from Florida
        Atlantic University. I enjoy building applications that are clean,
        reliable, and actually useful in real life. My main focus is backend and
        full-stack work with Java, Spring Boot, and modern frontend frameworks
        like Angular and React.
        <br />
        <br />
        I like simple, readable code, good structure, and clear communication.
        I&apos;m currently looking for full-time roles where I can contribute,
        learn from a strong team, and keep growing as an engineer.
      </motion.p>
    </section>
  );
}
