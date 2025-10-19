import React from "react";
import "./Portfolio.css";
import devyani from "../assets/devyani.jpg";
import plant28 from "../assets/plant28.jpg";

export default function Portfolio() {
  return (
    <div className="portfolio">
      {/* ===== Header ===== */}
      <header>
        <h1>Devyani Thombal</h1>
        <p>Web Developer | Designer | Programmer</p>
        <nav>
          <a href="#about">About</a>
          <a href="#skills">Skills</a>
          <a href="#projects">Projects</a>
          <a href="#hobbies">Hobbies</a>
          <a href="#contact">Contact</a>
        </nav>
      </header>

      {/* ===== About ===== */}
      <section id="about" className="about">
        <img
          src={devyani}
          alt="Devyani Thombal"
          className="profile-image"
        />
        <h2>About Me</h2>
        <p>
          Hi! I'm <strong>Devyani Thombal</strong>, a passionate web developer
          who loves creating clean, modern, and user-friendly websites. I enjoy
          turning ideas into reality with <strong>HTML, CSS, JavaScript, and
          modern frameworks</strong>, while continuously learning new
          technologies to build better digital experiences.
          <br />
          <br />
          Beyond coding, I focus on <strong>responsive design, performance
          optimization, and accessibility</strong>, ensuring that every project
          works seamlessly across devices. My goal is to craft engaging web
          solutions that not only look great but also deliver smooth
          functionality, enhancing the user experience and solving real-world
          problems.
        </p>
      </section>

      {/* ===== Skills ===== */}
      <section id="skills">
        <h2>Skills</h2>
        <div className="skills-grid">
          {[
            { name: "HTML & CSS", level: "90%" },
            { name: "JavaScript", level: "80%" },
            { name: "Python", level: "75%" },
            { name: "Java", level: "70%" },
          ].map((skill, i) => (
            <div key={i} className="skill-card">
              <h3>{skill.name}</h3>
              <div className="skill-level">
                <div
                  className="skill-bar"
                  style={{ width: skill.level }}
                ></div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ===== Projects ===== */}
      <section id="projects">
        <h2>Projects</h2>
        <div className="projects">
          <div className="project-card">
            <h3>Plant Monitoring System</h3>
            <img src={plant28} alt="Plant Monitoring System" />
            <p>
              Smart solution designed to track soil moisture, temperature,
              light, and humidity. It ensures proper plant care with real-time
              updates, saving water and reducing manual effort.
            </p>
            <button className="view-project-btn">View Project</button>
          </div>

          <div className="project-card">
            <h3>Expense Tracker</h3>
            <p>
              A simple yet effective tool to record, manage, and analyze daily
              expenses. Helps users monitor spending, set budgets, and achieve
              better financial control.
            </p>
            <button className="view-project-btn">View Project</button>
          </div>
        </div>
      </section>

      {/* ===== Hobbies ===== */}
      <section id="hobbies">
        <h2>Hobbies</h2>
        <div className="hobbies-grid">
          {[
            { icon: "🎨", title: "Designing", desc: "I enjoy exploring creative UI/UX ideas and designing visually appealing layouts." },
            { icon: "📚", title: "Reading", desc: "Reading tech blogs, books, and articles helps me stay updated and inspired." },
            { icon: "🎵", title: "Music", desc: "Listening to music keeps me motivated and helps me focus while coding." },
            { icon: "🌍", title: "Traveling", desc: "I love exploring new places, cultures, and experiences outside of coding." },
          ].map((hobby, i) => (
            <div key={i} className="hobby-card">
              <h3>{hobby.icon} {hobby.title}</h3>
              <p>{hobby.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ===== Contact ===== */}
      <section id="contact" className="contact">
        <h2>Contact</h2>
        <p>
          Email:{" "}
          <a href="mailto:devyani.thombal23@pcu.edu.in">
            devyani.thombal23@pcu.edu.in
          </a>
        </p>
        <p>
          LinkedIn:{" "}
          <a
            href="https://www.linkedin.com/in/devyani-thombal-7a7a3a290"
            target="_blank"
            rel="noopener noreferrer"
          >
            linkedin.com/in/devyani-thombal
          </a>
        </p>
        <p>
          GitHub:{" "}
          <a
            href="https://github.com/ThombalDevyani28"
            target="_blank"
            rel="noopener noreferrer"
          >
            github.com/ThombalDevyani28
          </a>
        </p>
      </section>

      {/* ===== Footer ===== */}
      <footer>
        <p>© 2025 Devyani Thombal | All Rights Reserved</p>
      </footer>
    </div>
  );
}