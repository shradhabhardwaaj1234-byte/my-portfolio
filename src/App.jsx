import "./App.css";

function App() {
  return (
    <>
      {/* Navbar */}
      <nav>
        <h2>Shraddha</h2>

        <div>
          <a href="#home">Home</a>
          <a href="#about">About</a>
          <a href="#skills">Skills</a>
          <a href="#projects">Projects</a>
          <a href="#contact">Contact</a>
        </div>
      </nav>

      {/* Hero */}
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

      {/* About */}
      <section id="about" className="content-section">
        <h2>About Me</h2>
        <p>
          I'm a BTech CSE student interested in technology, AI and
          machine learning. I enjoy learning by building things and
          understanding how they work.
        </p>
      </section>

      {/* Skills */}
      <section id="skills" className="content-section">
        <h2>Skills</h2>

        <div className="skills-list">
          <span>Python</span>
          <span>Java</span>
          <span>Machine Learning</span>
          <span>Pandas</span>
          <span>NumPy</span>
          <span>React</span>
          <span>Git & GitHub</span>
        </div>
      </section>

      {/* Projects */}
      <section id="projects" className="content-section">
        <h2>Projects</h2>

        <div className="project-card">
          <h3>My Project</h3>
          <p>
            Project description will go here.
          </p>
        </div>
      </section>

      {/* Contact */}
      <section id="contact" className="content-section">
        <h2>Contact</h2>

        <p>Email: your-email@example.com</p>
      </section>
    </>
  );
}

export default App;