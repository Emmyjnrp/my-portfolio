import { FaGithub, FaExternalLinkAlt } from "react-icons/fa";

function Projects() {
  const projects = [
    {
      title: "Movie Box",
      image: "/projects/movie-box.png",
      description:
        "A responsive movie application where users can search, filter, sort, like, favorite, and manage movies.",
      technologies: ["React", "JavaScript", "Tailwind CSS", "LocalStorage"],

      // 👇 PUT YOUR REAL LINKS HERE
      github: "https://github.com/yourusername/movie-box",
      live: "https://your-movie-box.vercel.app",
    },

    {
      title: "Developer Portfolio",
      description:
        "A responsive personal portfolio website showcasing my skills, projects, experience, and contact information.",
      technologies: ["React", "React Router", "Tailwind CSS"],

      github: "https://github.com/yourusername/portfolio",
      live: "https://your-portfolio.vercel.app",
    },

    {
      title: "Care-Konect",
      image: "/projects/carekonect.png",
      description:
        "A responsive demo clinic website for managing patient appointments and medical records.",
      technologies: [
        "HTML",
        "CSS",
        "JavaScript",
        "React",
        "Tailwind CSS",
        "React Router",
      ],

      // 👇 PUT YOUR REAL LINKS HERE
      github: "https://github.com/yourusername/care-konect",
      live: "https://your-care-konect.vercel.app",
    },
  ];

  return (
    <main className="bg-gray-50 min-h-screen">
      {/* Header */}
      <section className="pt-20 pb-12 px-8">
        <div className="max-w-6xl mx-auto text-center">
          <p className="text-blue-700 font-semibold uppercase tracking-wide">
            My Projects
          </p>

          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mt-3">
            Things I've Built
          </h1>

          <p className="text-gray-600 max-w-2xl mx-auto mt-5 leading-7">
            Here are some of the projects I've worked on while developing my
            frontend development skills.
          </p>
        </div>
      </section>

      {/* Projects */}
      <section className="pb-20 px-8">
        <div className="max-w-6xl mx-auto grid md:grid-cols-2 lg:grid-cols-3 gap-7">
          {projects.map((project, index) => (
            <div
              key={index}
              className="group bg-white rounded-2xl overflow-hidden border border-gray-100 shadow-sm hover:shadow-xl hover:-translate-y-2 transition-all duration-300"
            >
              {/* Project Image */}
              <div className="h-52 overflow-hidden">
                {project.image ? (
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition duration-500"
                  />
                ) : (
                  <div className="w-full h-full bg-gray-200 flex items-center justify-center">
                    <span className="text-gray-500">Project Preview</span>
                  </div>
                )}
              </div>

              {/* Content */}
              <div className="p-6">
                <h2 className="text-2xl font-bold text-gray-900">
                  {project.title}
                </h2>

                <p className="text-gray-600 mt-3 leading-6">
                  {project.description}
                </p>

                {/* Technologies */}
                <div className="flex flex-wrap gap-2 mt-5">
                  {project.technologies.map((technology, techIndex) => (
                    <span
                      key={techIndex}
                      className="text-sm bg-gray-100 text-gray-700 px-3 py-1 rounded-full"
                    >
                      {technology}
                    </span>
                  ))}
                </div>

                {/* Links */}
                <div className="flex gap-4 mt-6">
                  {/* GitHub */}
                  {project.github && (
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-2 text-gray-800 font-semibold hover:text-blue-700 transition"
                    >
                      <FaGithub />
                      GitHub
                    </a>
                  )}

                  {/* Live Demo */}
                  {project.live && (
                    <a
                      href={project.live}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-2 text-blue-700 font-semibold hover:text-blue-900 transition"
                    >
                      <FaExternalLinkAlt />
                      Live Demo
                    </a>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="bg-gray-900 py-16 px-8">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-white">
            Have a Project in Mind?
          </h2>

          <p className="text-gray-300 mt-4">
            I'm always interested in building useful and creative web
            experiences.
          </p>

          <a
            href="/contact"
            className="inline-block mt-7 bg-blue-700 text-white px-7 py-3 rounded-lg font-semibold hover:bg-blue-800 transition"
          >
            Let's Work Together
          </a>
        </div>
      </section>
    </main>
  );
}

export default Projects;
