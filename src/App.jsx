// src/App.js
import React from "react";
import "./App.css";
import Navbar from "./components/Navbar";

function App() {
  return (
    <div className="portfolio">
      <Navbar />
    
      {/* ===== HEADER / HERO ===== */}
      <header className="hero">
        <div className="hero-left">
          <p className="tag">Frontend & Python Developer</p>
          <h1 className="name">PRIDHEESH S</h1>
          <img src="/profile pic.jpg" alt="Profile" className="profile-img" />
          <p className="location">Chennai, India</p>

          <p className="summary">
            Motivated and detail-oriented Computer Science graduate with hands-on
            experience in web development and Python application development.
            Skilled in building responsive websites, interactive UI components, and
            software solutions using modern tools and frameworks. Strong
            problem-solving ability and a desire to learn new technologies.
          </p>

          <div className="hero-buttons">
            {/* Download resume from public folder */}
            <a
              href="/Pridheesh CV.pdf"
              download="Pridheesh CV.pdf"
              className="btn primary"
            >
              Download Resume
            </a>

            <a
              href="mailto:pridheeshsk5@gmail.com"
              className="btn secondary"
            >
              Contact Me
            </a>
          </div>

          <div className="hero-contact">
            <a href="mailto:pridheeshsk5@gmail.com">📧pridheeshsk5@gmail.com</a>
            <span>📱 +91 93609 49671</span>
            <a
              href="https://github.com/Pridheesh"
              target="_blank"
              rel="noreferrer"
            >
              🌐 github.com/Pridheesh
            </a>
          </div>
        </div>

        <div className="hero-right">
          <div className="hero-card">
            <h2>Open to Roles</h2>
            <ul>
              <li>Frontend Developer</li>
              <li>React.js Developer</li>
              <li>Python Developer</li>
              <li>Full Stack Intern / Trainee</li>
            </ul>
          </div>
        </div>
      </header>

      {/* ===== SECTIONS WRAPPER ===== */}
      <main className="content">
        {/* ==== TECHNICAL SKILLS ==== */}
        <section id="skills" className="section">
          <h2>Technical Skills</h2>
          <div className="grid">
            <div className="card">
              <h3>Frontend</h3>
              <p>HTML, CSS, Bootstrap, JavaScript, React.js</p>
            </div>
            <div className="card">
              <h3>Backend & Database</h3>
              <p>MySQL, MongoDB (Self-managed – Database Admin Path)</p>
            </div>
            <div className="card">
              <h3>Languages</h3>
              <p>Python (Certificate course completed)</p>
            </div>
            <div className="card">
              <h3>Tools & Other</h3>
              <p>Git & GitHub, Microsoft Excel (Basic), Office Automation Diploma</p>
            </div>
          </div>
        </section>

        {/* ==== PROJECTS ==== */}
        <section id="projects" className="section">
          <h2>Projects</h2>

          <div className="project-list">
            <div className="project-card">
              <h3>Irrumbukottai Restaurant – Responsive Web Application</h3>
              <p>
                Developed a responsive single-page website using HTML, CSS, and
                Bootstrap to showcase restaurant features and local attractions.
                Implemented reusable UI components including navbar, cards, and
                footer with custom styling for improved visual experience.
              </p>
              <a
                href="https://github.com/Pridheesh/irrumbukottai-resturent-wev.git"
                target="_blank"
                rel="noreferrer"
              >
                View on GitHub
              </a>
            </div>

            <div className="project-card">
              <h3>Navigate the News – React News Application</h3>
              <p>
                Built a real-time news platform using React.js that fetches articles
                from a public News API. Implemented modular components for category
                filtering and headlines display using React hooks and responsive UI.
              </p>
              <a
                href="https://github.com/Pridheesh/news-app.git"
                target="_blank"
                rel="noreferrer"
              >
                View on GitHub
              </a>
            </div>

            <div className="project-card">
              <h3>Simple Calculator – Python & Tkinter</h3>
              <p>
                Created a GUI-based calculator that performs basic arithmetic
                operations, using object-oriented programming and event-based UI
                handling in Tkinter.
              </p>
              <a
                href="https://github.com/Pridheesh/-simple-calculator.git"
                target="_blank"
                rel="noreferrer"
              >
                View on GitHub
              </a>
            </div>

            <div className="project-card">
              <h3>Personal Portfolio Website – React.js</h3>
              <p>
                Designed and developed a professional portfolio showcasing skills and
                projects using React.js, CSS Grid, and responsive layouts.
                Implemented reusable components and hooks for navigation and project
                filtering.
              </p>
              <span className="note">
                GitHub: (Add link after hosting / updating repository)
              </span>
            </div>
          </div>
        </section>

        {/* ==== EDUCATION ==== */}
        <section id="education" className="section">
          <h2>Education</h2>
          <div className="timeline">
            <div className="timeline-item">
              <h3>B.Sc. Computer Science</h3>
              <p>Shree ChandraPrabhu Jain College, University of Madras</p>
              <span>2025</span>
            </div>
            <div className="timeline-item">
              <h3>HSC</h3>
              <p>Velliyan Chettiyar Higher Secondary School – State Board</p>
              <span>2022</span>
            </div>
            <div className="timeline-item">
              <h3>SSLC</h3>
              <p>Pulicat National Matriculation School – State Board</p>
              <span>2019</span>
            </div>
          </div>
        </section>

        {/* ==== SOFT SKILLS ==== */}
        <section id="soft-skills" className="section">
          <h2>Soft Skills</h2>
          <ul className="pill-list">
            <li>Leadership & Team Collaboration</li>
            <li>Critical Thinking & Decision-Making</li>
            <li>Fast Learner & Adaptable</li>
            <li>Strong Communication (Tamil & English)</li>
          </ul>
        </section>

        {/* ==== CONTACT ==== */}
        <section id="contact" className="section">
          <h2>Get In Touch</h2>
          <p>
            I&apos;m actively looking for opportunities as a frontend / React.js
            developer or Python developer. Feel free to reach out!
          </p>

          <div className="contact-grid">
            <div>
              <h3>Email</h3>
              <a href="mailto:pridheeshsk5@gmail.com">pridheeshsk5@gmail.com</a>
            </div>
            <div>
              <h3>Phone</h3>
              <p>+91 93609 49671</p>
            </div>
            <div>
              <h3>GitHub</h3>
              <a
                href="https://github.com/Pridheesh"
                target="_blank"
                rel="noreferrer"
              >
                github.com/Pridheesh
              </a>
            </div>
          </div>
        </section>
      </main>

      {/* ==== FOOTER ==== */}
      <footer className="footer">
        <p>© {new Date().getFullYear()} PRIDHEESH S. All rights reserved.</p>
      </footer>
    </div>
  );
}

export default App;