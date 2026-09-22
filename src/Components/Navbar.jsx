import { useState } from "react";
import { Link } from "react-router-dom";
import { FaBars, FaTimes } from "react-icons/fa";

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  function closeMenu() {
    setMenuOpen(false);
  }

  return (
    <nav className="bg-white text-white shadow-sm sticky top-0 z-50">
      <div className="max-w-6xl mx-auto px-6 py-5 flex items-center justify-between">
        {/* Logo */}
        <Link
          to="/"
          onClick={closeMenu}
          className="text-2xl font-bold text-blue-700"
        >
          <img
            src="/logo3.png"
            alt="Navbarlogo"
            className="h-10 w-10 shadow-2xl"
          />
        </Link>

        {/* Desktop Navigation */}
        <div className="hidden md:flex items-center gap-7">
          <Link to="/" className="nav-link">
            Home
          </Link>

          <Link to="/about" className="nav-link">
            About
          </Link>

          <Link to="/experience" className="nav-link">
            Journey
          </Link>

          <Link to="/skills" className="nav-link">
            Skills
          </Link>

          <Link to="/projects" className="nav-link">
            Projects
          </Link>

          <Link to="/achievements" className="nav-link">
            Achievements
          </Link>

          <Link
            to="/contact"
            className="bg-blue-700 text-white px-5 py-2.5 rounded-lg hover:bg-blue-800 transition"
          >
            Contact
          </Link>
        </div>

        {/* Mobile Button */}
        <button
          onClick={() => setMenuOpen(!menuOpen)}
          className="md:hidden text-2xl text-gray-800 cursoor-pointer focus:outline-none"
          aria-label="Toggle navigation menu"
        >
          {menuOpen ? <FaTimes /> : <FaBars />}
        </button>
      </div>

      {/* Mobile Menu */}
      {menuOpen && (
        <div className="md:hidden border-t border-gray-100 bg-white px-6 pb-5">
          <div className="flex flex-col gap-4 pt-5">
            <Link onClick={closeMenu} to="/">
              Home
            </Link>

            <Link onClick={closeMenu} to="/about">
              About
            </Link>

            <Link onClick={closeMenu} to="/experience">
              Learning Journey
            </Link>

            <Link onClick={closeMenu} to="/skills">
              Skills
            </Link>

            <Link onClick={closeMenu} to="/projects">
              Projects
            </Link>

            <Link onClick={closeMenu} to="/achievements">
              Achievements
            </Link>

            <Link
              onClick={closeMenu}
              to="/contact"
              className="bg-blue-700 text-white text-center px-5 py-3 rounded-lg"
            >
              Contact Me
            </Link>
          </div>
        </div>
      )}
    </nav>
  );
}

export default Navbar;
