import { Link } from "react-router-dom";

function Home() {
  return (
    <main>
      {/* Hero Section */}
      <section className="min-h-[85vh] flex items-center bg-gray-50 px-8">
        <div className="max-w-6xl mx-auto w-full grid md:grid-cols-2 gap-12 items-center">
          {/* Left Side */}
          <div>
            <p className="text-blue-700 font-semibold text-lg mb-4 mt-4">
              FRONTEND DEVELOPER
            </p>

            <h1 className="text-5xl md:text-6xl font-bold text-gray-900 leading-tight">
              Building Modern &
              <span className="text-blue-700">
                {" "}
                Interactive Web Experiences.
              </span>
            </h1>

            <p className="text-gray-600 text-lg mt-6 max-w-xl leading-relaxed">
              I am a passionate Frontend Developer who creates responsive,
              user-friendly, and modern websites using HTML, CSS, JavaScript,
              React, and other modern web technologies.
            </p>

            {/* Buttons */}
            <div className="flex flex-wrap gap-4 mt-8">
              <Link
                to="/projects"
                className="bg-blue-700 text-white px-6 py-3 rounded-lg font-semibold hover:bg-blue-800 transition"
              >
                View My Projects
              </Link>

              <Link
                to="/contact"
                className="border border-gray-300 text-gray-800 px-6 py-3 rounded-lg font-semibold hover:bg-gray-100 transition"
              >
                Contact Me
              </Link>
            </div>
          </div>

          {/* Right Side */}
          <div className="flex justify-center">
            <div className="w-72 h-72 md:w-96 md:h-96 rounded-2xl bg-blue-100 flex items-center justify-center mb-4">
              <img
                src="/real.png"
                alt="Frontend Developer"
                className="w-full h-full object-cover rounded-2xl"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Quick Stats */}
      <section className="py-16 px-8 bg-white">
        <div className="max-w-6xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
          <div>
            <h2 className="text-4xl font-bold text-blue-700">10+</h2>
            <p className="text-gray-600 mt-2">Projects</p>
          </div>

          <div>
            <h2 className="text-4xl font-bold text-blue-700">5+</h2>
            <p className="text-gray-600 mt-2">Technologies</p>
          </div>

          <div>
            <h2 className="text-4xl font-bold text-blue-700">100%</h2>
            <p className="text-gray-600 mt-2">Responsive</p>
          </div>

          <div>
            <h2 className="text-4xl font-bold text-blue-700">24/7</h2>
            <p className="text-gray-600 mt-2">Learning</p>
          </div>
        </div>
      </section>
    </main>
  );
}

export default Home;
