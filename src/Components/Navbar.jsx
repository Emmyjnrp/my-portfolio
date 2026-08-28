import { Link } from "react-router-dom";

function Navbar() {
  return (
    <nav className="flex items-center justify-between px-8 py-5 bg-white shadow-sm">
      {/* Logo */}
      <Link to="/" className="text-2xl font-bold text-blue-700">
        BD<span className="text-gray-800">M.</span>
      </Link>

      {/* Navigation Links */}
      <div className="hidden md:flex items-center gap-8">
        <Link to="/" className="text-gray-700 hover:text-blue-700 transition">
          Home
        </Link>

        <Link
          to="/about"
          className="text-gray-700 hover:text-blue-700 transition"
        >
          About
        </Link>

        <Link
          to="/experience"
          className="text-gray-700 hover:text-blue-700 transition"
        >
          Experience
        </Link>

        <Link
          to="/skills"
          className="text-gray-700 hover:text-blue-700 transition"
        >
          Skills
        </Link>

        <Link
          to="/projects"
          className="text-gray-700 hover:text-blue-700 transition"
        >
          Projects
        </Link>

        <Link
          to="/achievements"
          className="text-gray-700 hover:text-blue-700 transition"
        >
          Achievements
        </Link>

        <Link
          to="/contact"
          className="bg-blue-700 text-white px-5 py-2.5 rounded-lg hover:bg-blue-800 transition"
        >
          Contact
        </Link>
      </div>
    </nav>
  );
}

export default Navbar;
