import { Link } from "react-router-dom";
import { FaGithub, FaLinkedin, FaArrowUp } from "react-icons/fa";

function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-gray-900 text-white">
      {/* Main Footer */}
      <div className="max-w-6xl mx-auto px-8 py-14">
        <div className="grid md:grid-cols-3 gap-10">
          {/* About */}
          <div>
            <Link to="/" className="text-2xl font-bold text-white">
              DEV<span className="text-blue-500">.</span>
            </Link>

            <p className="text-gray-400 mt-4 leading-7 max-w-sm">
              A passionate Frontend Developer focused on building modern,
              responsive, and user-friendly web experiences.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-semibold mb-5">Quick Links</h3>

            <div className="flex flex-col gap-3">
              <Link
                to="/"
                className="text-gray-400 hover:text-white transition"
              >
                Home
              </Link>

              <Link
                to="/about"
                className="text-gray-400 hover:text-white transition"
              >
                About
              </Link>

              <Link
                to="/skills"
                className="text-gray-400 hover:text-white transition"
              >
                Skills
              </Link>

              <Link
                to="/projects"
                className="text-gray-400 hover:text-white transition"
              >
                Projects
              </Link>

              <Link
                to="/achievements"
                className="text-gray-400 hover:text-white transition"
              >
                Achievements
              </Link>

              <Link
                to="/contact"
                className="text-gray-400 hover:text-white transition"
              >
                Contact
              </Link>
            </div>
          </div>

          {/* Social */}
          <div>
            <h3 className="text-lg font-semibold mb-5">Connect With Me</h3>

            <p className="text-gray-400 leading-7">
              Let's connect and build something amazing together.
            </p>

            <div className="flex gap-4 mt-5">
              <a
                href="https://github.com/yourusername"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub"
                className="w-11 h-11 rounded-lg bg-gray-800 flex items-center justify-center text-gray-300 hover:bg-blue-700 hover:text-white transition"
              >
                <FaGithub />
              </a>

              <a
                href="https://linkedin.com/in/yourusername"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                className="w-11 h-11 rounded-lg bg-gray-800 flex items-center justify-center text-gray-300 hover:bg-blue-700 hover:text-white transition"
              >
                <FaLinkedin />
              </a>
            </div>
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-gray-800 mt-12 pt-6 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-gray-500 text-sm">
            © {currentYear} Your Name. All rights reserved.
          </p>

          {/* Back to Top */}
          <button
            onClick={() =>
              window.scrollTo({
                top: 0,
                behavior: "smooth",
              })
            }
            className="flex items-center gap-2 text-gray-400 hover:text-white transition"
          >
            Back to top
            <FaArrowUp />
          </button>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
