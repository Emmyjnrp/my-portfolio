import {
  FaHtml5,
  FaCss3Alt,
  FaJs,
  FaReact,
  FaGitAlt,
  FaGithub,
  FaNodeJs,
} from "react-icons/fa";

import { SiTailwindcss, SiVite, SiFirebase } from "react-icons/si";

function Skills() {
  const skills = [
    {
      name: "HTML5",
      icon: <FaHtml5 />,
      description:
        "Building semantic, accessible, and well-structured web pages.",
      level: "Advanced",
    },
    {
      name: "CSS3",
      icon: <FaCss3Alt />,
      description:
        "Creating responsive layouts, animations, and modern user interfaces.",
      level: "Advanced",
    },
    {
      name: "JavaScript",
      icon: <FaJs />,
      description:
        "Creating interactive web experiences and dynamic functionality.",
      level: "Intermediate",
    },
    {
      name: "React",
      icon: <FaReact />,
      description:
        "Building reusable components and interactive single-page applications.",
      level: "Intermediate",
    },
    {
      name: "Tailwind CSS",
      icon: <SiTailwindcss />,
      description:
        "Designing responsive interfaces quickly using utility-first CSS.",
      level: "Intermediate",
    },
    {
      name: "Git",
      icon: <FaGitAlt />,
      description:
        "Managing code versions, branches, commits, and project history.",
      level: "Intermediate",
    },
    {
      name: "GitHub",
      icon: <FaGithub />,
      description:
        "Hosting projects, collaborating with developers, and managing repositories.",
      level: "Intermediate",
    },
    // {
    //   name: "Node.js",
    //   icon: <FaNodeJs />,
    //   description: "Learning backend development and server-side JavaScript.",
    //   level: "Beginner",
    // },
    {
      name: "Vite",
      icon: <SiVite />,
      description:
        "Using a fast modern development environment for React projects.",
      level: "Intermediate",
    },
    // {
    //   name: "Firebase",
    //   icon: <SiFirebase />,
    //   description: "Exploring authentication, databases, and backend services.",
    //   level: "Beginner",
    // },
  ];

  return (
    <main className="bg-gray-50 min-h-screen">
      {/* Header */}
      <section className="pt-20 pb-12 px-8">
        <div className="max-w-6xl mx-auto text-center">
          <p className="text-blue-700 font-semibold uppercase tracking-wide">
            My Skills
          </p>

          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mt-3">
            Technologies I Work With
          </h1>

          <p className="text-gray-600 max-w-2xl mx-auto mt-5 leading-7">
            Here are some of the technologies and tools I use to build modern,
            responsive, and user-friendly web applications.
          </p>
        </div>
      </section>

      {/* Skills Cards */}
      <section className="pb-20 px-8">
        <div className="max-w-6xl mx-auto grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {skills.map((skill, index) => (
            <div
              key={index}
              className="group bg-white p-7 rounded-2xl border border-gray-100 shadow-sm hover:shadow-xl hover:-translate-y-2 transition-all duration-300"
            >
              {/* Icon */}
              <div className="w-14 h-14 flex items-center justify-center rounded-xl bg-blue-50 text-blue-700 text-3xl mb-5 group-hover:bg-blue-700 group-hover:text-white transition-all duration-300">
                {skill.icon}
              </div>

              {/* Skill Name */}
              <h2 className="text-xl font-bold text-gray-900">{skill.name}</h2>

              {/* Description */}
              <p className="text-gray-600 mt-3 leading-6">
                {skill.description}
              </p>

              {/* Skill Level */}
              <div className="flex items-center justify-between mt-6">
                <span className="text-sm text-gray-500">Skill Level</span>

                <span className="text-sm font-semibold text-blue-700">
                  {skill.level}
                </span>
              </div>

              {/* Progress Bar */}
              <div className="w-full h-2 bg-gray-100 rounded-full mt-3 overflow-hidden">
                <div
                  className={`h-full rounded-full ${
                    skill.level === "Advanced"
                      ? "w-[90%]"
                      : skill.level === "Intermediate"
                        ? "w-[70%]"
                        : "w-[40%]"
                  } bg-blue-700`}
                ></div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Bottom Section */}
      <section className="bg-gray-900 py-16 px-8">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-white">
            Always Learning. Always Improving.
          </h2>

          <p className="text-gray-300 mt-4 leading-7">
            Web development is constantly evolving, so I continue to learn new
            technologies, improve my existing skills, and build practical
            projects to become a better developer.
          </p>
        </div>
      </section>
    </main>
  );
}

export default Skills;
