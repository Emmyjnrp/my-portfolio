import {
  FaTrophy,
  FaCertificate,
  FaCode,
  FaGraduationCap,
} from "react-icons/fa";

function Achievements() {
  const achievements = [
    {
      icon: <FaCode />,
      title: "Frontend Projects",
      description:
        "Built multiple responsive and interactive web applications using modern frontend technologies.",
      year: "2026",
    },

    {
      icon: <FaCertificate />,
      title: "Web Development Training",
      description:
        "Completed practical training focused on frontend and full-stack web development.",
      year: "2026",
    },

    {
      icon: <FaGraduationCap />,
      title: "Continuous Learning",
      description:
        "Continuously improving my knowledge of JavaScript, React, Tailwind CSS, Git, and modern web development.",
      year: "Ongoing",
    },

    {
      icon: <FaTrophy />,
      title: "Personal Development",
      description:
        "Successfully completed several personal projects to strengthen my problem-solving and development skills.",
      year: "2026",
    },
  ];

  return (
    <main className="bg-gray-50 min-h-screen">
      {/* Header */}
      <section className="pt-20 pb-12 px-8">
        <div className="max-w-6xl mx-auto text-center">
          <p className="text-blue-700 font-semibold uppercase tracking-wide">
            Achievements
          </p>

          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mt-3">
            My Achievements
          </h1>

          <p className="text-gray-600 max-w-2xl mx-auto mt-5 leading-7">
            A collection of milestones, certifications, projects, and
            experiences that represent my growth as a developer.
          </p>
        </div>
      </section>

      {/* Achievement Cards */}
      <section className="pb-20 px-8">
        <div className="max-w-5xl mx-auto grid md:grid-cols-2 gap-7">
          {achievements.map((achievement, index) => (
            <div
              key={index}
              className="group bg-white p-8 rounded-2xl border border-gray-100 shadow-sm hover:shadow-xl hover:-translate-y-2 transition-all duration-300"
            >
              {/* Icon */}
              <div className="flex items-center justify-between">
                <div className="w-14 h-14 rounded-xl bg-blue-50 text-blue-700 flex items-center justify-center text-2xl group-hover:bg-blue-700 group-hover:text-white transition-all duration-300">
                  {achievement.icon}
                </div>

                <span className="text-sm font-semibold text-blue-700 bg-blue-50 px-3 py-1 rounded-full">
                  {achievement.year}
                </span>
              </div>

              {/* Content */}
              <h2 className="text-2xl font-bold text-gray-900 mt-6">
                {achievement.title}
              </h2>

              <p className="text-gray-600 mt-3 leading-7">
                {achievement.description}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Learning Section */}
      <section className="bg-white py-20 px-8">
        <div className="max-w-4xl mx-auto text-center">
          <p className="text-blue-700 font-semibold uppercase">
            Growth Mindset
          </p>

          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mt-3">
            The Journey Doesn't Stop Here
          </h2>

          <p className="text-gray-600 mt-5 leading-7">
            Every project and challenge is an opportunity to learn something
            new. My goal is to keep improving my technical skills and become a
            developer capable of building useful, reliable, and engaging digital
            experiences.
          </p>
        </div>
      </section>
    </main>
  );
}

export default Achievements;
