function App() {
  return (
    <>
      <nav className="navbar">
        <h2 className="logo">🚀 Anurag.dev</h2>

        <ul className="nav-links">
          <li>Home</li>
          <li>About</li>
          <li>Skills</li>
          <li>Projects</li>
          <li>Contact</li>
        </ul>
      </nav>

      <section className="hero">
        <div className="hero-content">
          <h1>Hi, I'm Anurag Meena</h1>

          <p>
            I build modern, responsive, and high-performance websites
            using React, JavaScript, and Vite. Passionate about
            creating clean user experiences and solving real-world
            problems with code.
          </p>

          <div className="hero-buttons">
            <button>View Projects</button>
            <button>Contact Me</button>
          </div>
        </div>
      </section>

      <div className="container">
        <h2>About Me</h2>

        <p>
          I am a Frontend Developer specializing in React,
          JavaScript, HTML, and CSS. I enjoy building modern,
          responsive, and user-friendly websites. My focus is on
          clean design, fast performance, and delivering quality
          work that helps businesses grow online.
        </p>

        <h2>Skills</h2>

        <div className="projects">
          <div className="card">⚡ HTML5</div>
          <div className="card">🎨 CSS3</div>
          <div className="card">🚀 JavaScript</div>
          <div className="card">⚛️ React</div>
          <div className="card">🔥 Vite</div>
          <div className="card">💻 Responsive Design</div>
        </div>

        <h2>Projects</h2>

        <div className="projects">
          <div className="card">
            <h3>Portfolio Website</h3>
            <p>Modern portfolio built using React and Vite.</p>
          </div>

          <div className="card">
            <h3>Gym Website</h3>
            <p>Responsive fitness website with modern UI.</p>
          </div>

          <div className="card">
            <h3>AI Chat App</h3>
            <p>Interactive chatbot interface inspired by ChatGPT.</p>
          </div>
        </div>

        <h2>Contact Me</h2>

        <div className="contact">
          <p>Email: anuragmeena9800@gmail.com</p>

          <a
            href="mailto:anuragmeena9800@gmail.com"
            className="contact-btn"
          >
            Send Email
          </a>
        </div>
      </div>

      <footer className="footer">
        <p>© 2026 Anurag Meena. All Rights Reserved.</p>
      </footer>
    </>
  );
}

export default App;