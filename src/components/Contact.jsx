import { motion } from "framer-motion";

export default function Contact() {
  return (
    <section id="contact" className="max-w-3xl mx-auto text-center pb-16">
      <motion.h2
        initial={{ opacity: 0, y: -15 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
        className="text-3xl sm:text-4xl font-bold mb-6"
      >
        Contact
      </motion.h2>

      <motion.p
        initial={{ opacity: 0, y: 10 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
        className="text-sm sm:text-base text-gray-300 mb-6"
      >
        I&apos;m open to full-time roles, internships, or collaboration
        opportunities. Feel free to reach out.
      </motion.p>

      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="flex flex-col sm:flex-row gap-4 justify-center items-center"
      >
        <a
          href="mailto:youremail@example.com"
          className="bg-[#3A86FF] hover:bg-[#00A6FB] transition px-6 py-3 rounded-xl text-sm sm:text-base shadow-lg shadow-blue-600/30"
        >
          Email Me
        </a>
        <a
          href="https://www.linkedin.com/in/niiiiiiikhil"
          target="_blank"
          rel="noreferrer"
          className="border border-[#3A86FF] hover:bg-[#1E2A78] transition px-6 py-3 rounded-xl text-sm sm:text-base text-[#3A86FF]"
        >
          View LinkedIn
        </a>
      </motion.div>
    </section>
  );
}
