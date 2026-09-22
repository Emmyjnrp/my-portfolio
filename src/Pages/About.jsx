function About() {
  return (
    <main className="bg-gray-50">
      {/* About Hero */}
      <section className="py-20 px-8">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-14">
            <p className="text-blue-700 font-semibold uppercase tracking-wide">
              About Me
            </p>

            <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mt-3">
              A Little About Me
            </h1>

            <p className="text-gray-600 mt-4 max-w-2xl mx-auto">
              I'm a passionate Frontend Developer who enjoys turning ideas into
              modern, responsive, and user-friendly web experiences.
            </p>
          </div>

          {/* Main Content */}
          <div className="grid md:grid-cols-2 gap-12 items-center">
            {/* Image / Profile Area */}
            <div className="flex justify-center">
              <div className="w-72 h-80 md:w-96 md:h-96 bg-blue-100 rounded-2xl flex items-center justify-center">
                <img
                  src="/real.png"
                  alt="Photo"
                  className="w-full h-[70vh] object-cover rounded-2xl"
                />
              </div>
            </div>

            {/* Text */}
            <div>
              <h2 className="text-3xl font-bold text-gray-900 mb-5">
                Hello, I'm a Frontend Developer 👋
              </h2>

              <p className="text-gray-600 leading-7 mb-5">
                I am a frontend developer passionate about creating websites
                that are clean, responsive, accessible, and easy to use. I enjoy
                solving problems with code and continuously improving my
                development skills.
              </p>

              <p className="text-gray-600 leading-7 mb-5">
                My main focus is building interactive user interfaces with
                modern technologies such as HTML, CSS, JavaScript, React, and
                Tailwind CSS.
              </p>

              <p className="text-gray-600 leading-7">
                I am constantly learning new technologies, working on practical
                projects, and looking for opportunities to grow as a
                professional developer.
              </p>

              {/* Personal Information */}
              <div className="grid grid-cols-2 gap-5 mt-8">
                <div>
                  <p className="text-sm text-gray-500">Name</p>
                  <p className="font-semibold text-gray-900">
                    Ajiere Chukwuemeka
                  </p>
                </div>

                <div>
                  <p className="text-sm text-gray-500">Role</p>
                  <p className="font-semibold text-gray-900">
                    Frontend Developer
                  </p>
                </div>

                <div>
                  <p className="text-sm text-gray-500">Experience</p>
                  <p className="font-semibold text-gray-900">Your Experience</p>
                </div>

                <div>
                  <p className="text-sm text-gray-500">Location</p>
                  <p className="font-semibold text-gray-900">Your Location</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* My Approach */}
      <section className="py-20 px-8 bg-white">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <p className="text-blue-700 font-semibold">MY APPROACH</p>

            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mt-2">
              How I Build Websites
            </h2>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {/* Card 1 */}
            <div className="p-8 rounded-xl bg-gray-50 border border-gray-100">
              <div className="text-3xl mb-4">💡</div>

              <h3 className="text-xl font-bold text-gray-900 mb-3">
                Understand
              </h3>

              <p className="text-gray-600 leading-7">
                I first understand the project requirements, target users, and
                goals before writing code.
              </p>
            </div>

            {/* Card 2 */}
            <div className="p-8 rounded-xl bg-gray-50 border border-gray-100">
              <div className="text-3xl mb-4">💻</div>

              <h3 className="text-xl font-bold text-gray-900 mb-3">Build</h3>

              <p className="text-gray-600 leading-7">
                I transform ideas and designs into responsive interfaces using
                modern frontend technologies.
              </p>
            </div>

            {/* Card 3 */}
            <div className="p-8 rounded-xl bg-gray-50 border border-gray-100">
              <div className="text-3xl mb-4">🚀</div>

              <h3 className="text-xl font-bold text-gray-900 mb-3">Improve</h3>

              <p className="text-gray-600 leading-7">
                I test, optimize, and continuously improve the user experience
                and performance of my projects.
              </p>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}

export default About;
