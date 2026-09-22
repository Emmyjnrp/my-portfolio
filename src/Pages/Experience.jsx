import { FaGraduationCap, FaCode, FaReact, FaGitAlt } from "react-icons/fa";

function Experience() {
  const journey = [
    {
      period: "2026 - Present",
      title: "Frontend Development",
      place: "Current Learning",
      description:
        "Currently developing my frontend skills by building responsive and interactive web applications with React, JavaScript, and Tailwind CSS.",
      skills: ["React", "JavaScript", "Tailwind CSS"],
      icon: <FaReact />,
    },

    {
      period: "2026",
      title: "React & Modern Frontend Development",
      place: "Learning & Projects",
      description:
        "Learned how to build reusable React components, manage state with hooks, work with props, handle events, use React Router, and create dynamic user interfaces.",
      skills: ["React", "React Router", "Hooks"],
      icon: <FaCode />,
    },

    {
      period: "2025 - 2026",
      title: "JavaScript Development",
      place: "Learning & Practice",
      description:
        "Built a foundation in JavaScript including functions, arrays, objects, array methods, DOM manipulation, events, promises, APIs, and asynchronous programming.",
      skills: ["JavaScript", "DOM", "APIs"],
      icon: <FaCode />,
    },

    {
      period: "2025",
      title: "Web Development Fundamentals",
      place: "Learning & Practice",
      description:
        "Started my web development journey by learning how to structure websites with HTML and style responsive interfaces using CSS.",
      skills: ["HTML5", "CSS3", "Responsive Design"],
      icon: <FaGraduationCap />,
    },

    {
      period: "2026",
      title: "Git & GitHub",
      place: "Development Workflow",
      description:
        "Learned how to use Git and GitHub to manage projects, create commits, work with repositories, and collaborate using version control.",
      skills: ["Git", "GitHub", "Version Control"],
      icon: <FaGitAlt />,
    },
  ];

  return (
    <main className="bg-gray-50 min-h-screen">
      {/* Header */}
      <section className="pt-20 pb-12 px-8">
        <div className="max-w-6xl mx-auto text-center">
          <p className="text-blue-700 font-semibold uppercase tracking-wide">
            My Learning Journey
          </p>

          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mt-3">
            My Journey in Web Development
          </h1>

          <p className="text-gray-600 max-w-2xl mx-auto mt-5 leading-7">
            My journey into web development has been a continuous process of
            learning, practicing, building projects, and improving my
            problem-solving skills.
          </p>
        </div>
      </section>

      {/* Timeline */}
      <section className="pb-20 px-8">
        <div className="max-w-4xl mx-auto">
          <div className="relative">
            {/* Timeline Line */}
            <div className="absolute left-5 md:left-1/2 top-0 bottom-0 w-0.5 bg-blue-200 md:-translate-x-1/2"></div>

            {journey.map((item, index) => (
              <div
                key={index}
                className={`relative flex flex-col md:flex-row items-start mb-12 ${
                  index % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"
                }`}
              >
                {/* Icon */}
                <div className="absolute left-0 md:left-1/2 w-10 h-10 rounded-full bg-blue-700 text-white flex items-center justify-center z-10 md:-translate-x-1/2">
                  {item.icon}
                </div>

                {/* Card */}
                <div
                  className={`ml-14 md:ml-0 w-[calc(100%-3.5rem)] md:w-[45%] bg-white p-5 md:p-7 rounded-2xl border border-gray-100 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 break-words ${
                    index % 2 === 0 ? "md:mr-auto" : "md:ml-auto"
                  }`}
                >
                  {/* Period */}
                  <span className="inline-block text-sm font-semibold text-blue-700 bg-blue-50 px-3 py-1 rounded-full">
                    {item.period}
                  </span>

                  {/* Title */}
                  <h2 className="text-2xl font-bold text-gray-900 mt-4">
                    {item.title}
                  </h2>

                  {/* Place */}
                  <h3 className="text-gray-500 font-medium mt-1">
                    {item.place}
                  </h3>

                  {/* Description */}
                  <p className="text-gray-600 leading-7 mt-4">
                    {item.description}
                  </p>

                  {/* Skills */}
                  <div className="flex flex-wrap gap-2 mt-5">
                    {item.skills.map((skill, skillIndex) => (
                      <span
                        key={skillIndex}
                        className="text-sm bg-gray-100 text-gray-700 px-3 py-1 rounded-full"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Current Goal */}
      <section className="bg-white py-20 px-8">
        <div className="max-w-4xl mx-auto text-center">
          <div className="w-16 h-16 mx-auto rounded-full bg-blue-50 text-blue-700 flex items-center justify-center text-2xl">
            <FaGraduationCap />
          </div>

          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mt-6">
            What's Next?
          </h2>

          <p className="text-gray-600 mt-5 leading-7">
            My goal is to continue improving my frontend development skills,
            build more real-world projects, learn backend technologies, and
            eventually become a well-rounded full-stack developer.
          </p>
        </div>
      </section>
    </main>
  );
}

export default Experience;
