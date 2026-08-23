import "./App.css";

function App() {
  return (
    <>
      {/* NAVBAR */}
      <nav>
        <h2>Shraddha</h2>

        <div className="nav-links">
          <a href="#home">Home</a>
          <a href="#about">About</a>
          <a href="#skills">Skills</a>
          <a href="#projects">Projects</a>
          <a href="#contact">Contact</a>
        </div>
      </nav>

      {/* HERO */}
      <section id="home" className="hero">
        <div className="hero-text">
          <p className="intro">Hi, I'm</p>

          <h1>Shraddha</h1>

          <h2>BTech CSE | AI/ML Enthusiast</h2>

          <p className="description">
            I’m exploring software development, data and machine learning
            while building projects and improving my problem-solving skills.
          </p>

          <div className="hero-buttons">
            <a href="#projects">View Projects</a>
            <a href="#contact">Contact Me</a>
          </div>
        </div>
      </section>

      {/* ABOUT */}
      <section id="about" className="content-section">
        <h2>About Me</h2>

        <p>
          I'm a BTech CSE student interested in software development,
          artificial intelligence, data science and machine learning.
          I enjoy learning new technologies by building practical projects
          and solving problems through code.
        </p>
      </section>

      {/* SKILLS */}
      <section id="skills" className="content-section">
        <h2>Skills</h2>

        <div className="skills-list">
          <span>Python</span>
          <span>Java</span>
          <span>Machine Learning</span>
          <span>Pandas</span>
          <span>NumPy</span>
          <span>Matplotlib</span>
          <span>React</span>
          <span>Git & GitHub</span>
        </div>
      </section>

      {/* PROJECTS */}
      <section id="projects" className="content-section">
        <h2>Projects</h2>

        <div className="projects-container">

          <div className="project-card">
            <h3>Portfolio Website</h3>

            <p>
              A responsive personal portfolio website built using React.
              It showcases my skills, projects and learning journey.
            </p>

            <div className="project-tech">
              <span>React</span>
              <span>CSS</span>
              <span>Vite</span>
            </div>
          </div>

          <div className="project-card">
            <h3>Machine Learning Projects</h3>

            <p>
              Worked with Python, Pandas, NumPy and Scikit-learn to explore
              data preprocessing, regression, classification and machine
              learning concepts.
            </p>

            <div className="project-tech">
              <span>Python</span>
              <span>Pandas</span>
              <span>Scikit-learn</span>
            </div>
          </div>

          <div className="project-card">
            <h3>Data Analysis</h3>

            <p>
              Practiced data cleaning, visualization and analysis using
              Python libraries such as Pandas, NumPy and Matplotlib.
            </p>

            <div className="project-tech">
              <span>Python</span>
              <span>NumPy</span>
              <span>Matplotlib</span>
            </div>
          </div>

        </div>
      </section>

      {/* CONTACT */}
      <section id="contact" className="content-section contact-section">
        <h2>Contact Me</h2>

        <p>
          I'm always interested in learning, building projects and
          connecting with people in technology.
        </p>

        <div className="contact-links">
          <a href="mailto:shradhabhardwaaj1234@gmail.com">
            Email Me
          </a>

          <a
            href="https://github.com/shradhabhardwaaj1234-byte"
            target="_blank"
            rel="noreferrer"
          >
            GitHub
          </a>
        </div>
      </section>

      {/* FOOTER */}
      <footer>
        <p>© 2026 Shraddha. Built with React.</p>
      </footer>
    </>
  );
}

export default App;