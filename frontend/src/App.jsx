import React from "react";
import { motion } from "framer-motion";
import { Github, Linkedin, Mail, ExternalLink } from "lucide-react";
import "./App.css";

const projects = [
  {
    title: "HouseHunt (MERN)",
    desc: "A full-stack real estate platform with authentication, property listings, booking system, and admin dashboard.",
    tech: ["React", "Node.js", "Express", "MongoDB"],
    github: "https://github.com/Anirudh071006/HouseHunt",
    live: "#",
  },
  {
    title: "Library Management System",
    desc: "REST API with JWT authentication, CRUD operations, and deployed on Render.",
    tech: ["Node.js", "Express", "MongoDB"],
    github: "https://github.com/Anirudh071006/LibraryManagement",
    live: "https://librarymanagement-044.onrender.com",
  },
  {
    title: "Logistic Regression from Scratch",
    desc: "Implemented logistic regression using gradient descent and mathematical concepts.",
    tech: ["Python", "NumPy"],
    github: "#",
    live: "#",
  },
];

const achievements = [
  "Built and deployed multiple MERN stack applications",
  "Strong foundation in Machine Learning (Regression, Probability)",
  "Experience with REST APIs and backend systems",
  "Continuously improving DSA and problem-solving skills",
];

export default function App() {
  return (
    <div id="center" className="bg-black text-white min-h-screen">

      {/* HERO */}
      <section className="hero text-center py-24">
        <motion.h1
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-5xl md:text-6xl font-bold"
        >
          Hi, I'm Aniruddha Singh 👋
        </motion.h1>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
          className="text-gray-400 mt-4 text-lg"
        >
          Full Stack Developer (MERN) | Backend Focused | Machine Learning Enthusiast
        </motion.p>

        {/* SOCIAL LINKS (SPACED PROPERLY) */}
        <div style={{ display: "flex", justifyContent: "center", gap: "24px", marginTop: "32px" }}>
          <a href="https://github.com/Anirudh071006" target="_blank" rel="noopener noreferrer">
            <Github />
          </a>
          <a href="https://www.linkedin.com/in/aniruddha-singh-334a8a34b/" target="_blank" rel="noopener noreferrer">
            <Linkedin />
          </a>
          <a href="mailto:your-email@gmail.com">
            <Mail />
          </a>
        </div>

        <button
          className="counter mt-8"
          onClick={() => document.getElementById("projects").scrollIntoView({ behavior: "smooth" })}
        >
          View Projects
        </button>
      </section>

      {/* ABOUT */}
      <section className="py-20 max-w-4xl text-center">
        <h2 className="text-3xl font-bold mb-6">About Me</h2>
        <p className="text-gray-400 leading-relaxed">
          I'm a Computer Science (AI) student at KIET Group of Institutions with a strong interest in full stack development and machine learning.
          I specialize in building scalable backend systems using the MERN stack and have experience deploying real-world applications.
          I enjoy solving real-world problems and continuously improving my technical skills.
        </p>
      </section>

      {/* PROJECTS */}
      <section id="projects" className="py-20 w-full">
        <h2 className="text-3xl font-bold mb-10 text-center">Projects</h2>

        <div id="next-steps">
          {projects.map((p, i) => (
            <motion.div key={i} whileHover={{ scale: 1.05 }}>
              <h3 className="text-xl font-bold mb-2">{p.title}</h3>
              <p className="text-gray-400 text-sm mb-4">{p.desc}</p>

              <ul>
                {p.tech.map((t, idx) => (
                  <li key={idx}>
                    <a href="#">{t}</a>
                  </li>
                ))}
              </ul>

              <div style={{ display: "flex", gap: "12px", marginTop: "12px" }}>
                <a href={p.github} target="_blank" rel="noopener noreferrer">
                  <Github size={18} />
                </a>
                <a href={p.live} target="_blank" rel="noopener noreferrer">
                  <ExternalLink size={18} />
                </a>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* ACHIEVEMENTS (FIXED - NO EXTRA BULLETS) */}
      <section className="py-20 text-center">
        <h2 className="text-3xl font-bold mb-6">Achievements</h2>
        <div className="text-gray-400 space-y-3">
          {achievements.map((a, i) => (
            <p key={i}>✔ {a}</p>
          ))}
        </div>
      </section>

      {/* CONTACT */}
      <section id="spacer" className="text-center">
        <h2 className="text-2xl mb-4">Let's Connect</h2>
        <div style={{ display: "flex", justifyContent: "center", gap: "24px" }}>
          <a href="https://github.com/Anirudh071006" target="_blank" rel="noopener noreferrer">
            <Github />
          </a>
          <a href="https://www.linkedin.com/in/aniruddha-singh-334a8a34b/" target="_blank" rel="noopener noreferrer">
            <Linkedin />
          </a>
          <a href="mailto:your-email@gmail.com">
            <Mail />
          </a>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="text-center py-6 text-gray-500 text-sm">
        © {new Date().getFullYear()} Aniruddha Singh | Built with React ⚡
      </footer>
    </div>
  );
}
