import { useState } from "react";
import {
  FaEnvelope,
  FaPhone,
  FaMapMarkerAlt,
  FaGithub,
  FaLinkedin,
} from "react-icons/fa";

function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });

  function handleChange(event) {
    const { name, value } = event.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  }

  function handleSubmit(event) {
    event.preventDefault();

    console.log("Form submitted:", formData);

    alert("Thank you! Your message has been received.");

    setFormData({
      name: "",
      email: "",
      message: "",
    });
  }

  return (
    <main className="bg-gray-50 min-h-screen">
      {/* Header */}
      <section className="pt-20 pb-12 px-8">
        <div className="max-w-6xl mx-auto text-center">
          <p className="text-blue-700 font-semibold uppercase tracking-wide">
            Get In Touch
          </p>

          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mt-3">
            Let's Work Together
          </h1>

          <p className="text-gray-600 max-w-2xl mx-auto mt-5 leading-7">
            Have a project idea, opportunity, or just want to connect? Feel free
            to send me a message.
          </p>
        </div>
      </section>

      {/* Contact Content */}
      <section className="pb-20 px-8">
        <div className="max-w-6xl mx-auto grid lg:grid-cols-2 gap-10">
          {/* Contact Information */}
          <div className="bg-gray-900 rounded-2xl p-8 md:p-10 text-white">
            <h2 className="text-3xl font-bold">Contact Information</h2>

            <p className="text-gray-300 mt-4 leading-7">
              I'm open to discussing new projects, collaborations, internship
              opportunities, and interesting ideas.
            </p>

            {/* Email */}
            <div className="flex items-center gap-4 mt-10">
              <div className="w-12 h-12 rounded-xl bg-blue-700 flex items-center justify-center">
                <FaEnvelope />
              </div>

              <div>
                <p className="text-gray-400 text-sm">Email</p>

                <a
                  href="ajierechukwuemeka@gmail.com"
                  className="hover:text-blue-400 transition"
                >
                  ajierechukwuemeka@gmail.com
                </a>
              </div>
            </div>

            {/* Phone */}
            <div className="flex items-center gap-4 mt-7">
              <div className="w-12 h-12 rounded-xl bg-blue-700 flex items-center justify-center">
                <FaPhone />
              </div>

              <div>
                <p className="text-gray-400 text-sm">Phone</p>

                <a
                  href="tel:+234 7025455307"
                  className="hover:text-blue-400 transition"
                >
                  +234 7025455307
                </a>
              </div>
            </div>

            {/* Location */}
            <div className="flex items-center gap-4 mt-7">
              <div className="w-12 h-12 rounded-xl bg-blue-700 flex items-center justify-center">
                <FaMapMarkerAlt />
              </div>

              <div>
                <p className="text-gray-400 text-sm">Location</p>

                <p>Aba, Abia State</p>
              </div>
            </div>

            {/* Social Links */}
            <div className="mt-10">
              <p className="text-gray-400 text-sm mb-4">Connect With Me</p>

              <div className="flex gap-4">
                <a
                  href="https://github.com/Emmyjnrp"
                  target="https://github.com/Emmyjnrp"
                  rel="noopener noreferrer"
                  className="w-11 h-11 rounded-lg bg-gray-800 flex items-center justify-center hover:bg-blue-700 transition"
                  aria-label="GitHub"
                >
                  <FaGithub />
                </a>

                <a
                  href="https://www.linkedin.com/in/ajiere-chukwuemeka-961267434/?isSelfProfile=true"
                  target="https://www.linkedin.com/in/ajiere-chukwuemeka-961267434/?isSelfProfile=true"
                  rel="noopener noreferrer"
                  className="w-11 h-11 rounded-lg bg-gray-800 flex items-center justify-center hover:bg-blue-700 transition"
                  aria-label="LinkedIn"
                >
                  <FaLinkedin />
                </a>
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div className="bg-white rounded-2xl p-8 md:p-10 shadow-sm border border-gray-100">
            <h2 className="text-3xl font-bold text-gray-900">
              Send Me a Message
            </h2>

            <form onSubmit={handleSubmit} className="mt-8 space-y-6">
              {/* Name */}
              <div>
                <label
                  htmlFor="name"
                  className="block text-sm font-semibold text-gray-700 mb-2"
                >
                  Your Name
                </label>

                <input
                  id="name"
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="Enter your name"
                  required
                  className="w-full border border-gray-300 rounded-lg px-4 py-3 outline-none focus:border-blue-700 focus:ring-2 focus:ring-blue-100"
                />
              </div>

              {/* Email */}
              <div>
                <label
                  htmlFor="email"
                  className="block text-sm font-semibold text-gray-700 mb-2"
                >
                  Email Address
                </label>

                <input
                  id="email"
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="Enter your email"
                  required
                  className="w-full border border-gray-300 rounded-lg px-4 py-3 outline-none focus:border-blue-700 focus:ring-2 focus:ring-blue-100"
                />
              </div>

              {/* Message */}
              <div>
                <label
                  htmlFor="message"
                  className="block text-sm font-semibold text-gray-700 mb-2"
                >
                  Your Message
                </label>

                <textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="Write your message..."
                  rows="6"
                  required
                  className="w-full border border-gray-300 rounded-lg px-4 py-3 outline-none resize-none focus:border-blue-700 focus:ring-2 focus:ring-blue-100"
                ></textarea>
              </div>

              {/* Submit */}
              <button
                type="submit"
                className="w-full bg-blue-700 text-white py-3 rounded-lg font-semibold hover:bg-blue-800 transition"
              >
                Send Message
              </button>
            </form>
          </div>
        </div>
      </section>
    </main>
  );
}

export default Contact;
