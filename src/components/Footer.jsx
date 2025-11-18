export default function Footer() {
  return (
    <footer className="py-8 text-center text-gray-400 border-t border-white/10 mt-16">
      <p>© {new Date().getFullYear()} Sai Nikhil Chanumolu • All rights reserved.</p>

      <div className="flex justify-center space-x-6 mt-4">
        <a href="https://www.linkedin.com/in/niiiiiiikhil" target="_blank" className="hover:text-pink-400 transition">LinkedIn</a>
        <a href="https://github.com/niiiiiiikhil" target="_blank" className="hover:text-pink-400 transition">GitHub</a>
        <a href="https://instagram.com/niiiiiiikhil" target="_blank" className="hover:text-pink-400 transition">Instagram</a>
      </div>
    </footer>
  );
}
