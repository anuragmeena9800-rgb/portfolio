function App() {
  return (
    <>
      <nav className="navbar">
        <h2 className="logo">🚀 Anurag.dev</h2>

        <ul className="nav-links">
          <li>Home</li>
          <li>About</li>
          <li>Skills</li>
          <li>Services</li>
          <li>Projects</li>
          <li>Contact</li>
        </ul>
      </nav>

      <section className="hero">
        <div className="hero-content">
          <h1>Hi, I'm Anurag Meena</h1>

          <p>
            Frontend Developer specializing in React, JavaScript,
            HTML, CSS and Vite. I build modern, responsive and
            user-friendly websites.
          </p>

          <div className="hero-buttons">
            <a
              href="https://wa.me/918949210982"
              target="_blank"
              rel="noreferrer"
            >
              <button>📱 Hire Me</button>
            </a>

            <a href="mailto:anuragmeena9800@gmail.com">
              <button>📧 Email Me</button>
            </a>
          </div>
        </div>
      </section>

      <div className="container">
        <h2>About Me</h2>

        <p>
          I am a Frontend Developer passionate about creating
          modern, responsive and high-performance websites.
          My focus is on clean design, user experience and
          helping businesses grow online.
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

        <h2>Services</h2>

        <div className="projects">
          <div className="card">
            <h3>Portfolio Websites</h3>
            <p>
              Professional personal portfolio websites for
              students, freelancers and developers.
            </p>
          </div>

          <div className="card">
            <h3>Landing Pages</h3>
            <p>
              Responsive and modern landing pages for businesses.
            </p>
          </div>

          <div className="card">
            <h3>React Development</h3>
            <p>
              Frontend development using React and Vite.
            </p>
          </div>

          <div className="card">
            <h3>Bug Fixing</h3>
            <p>
              Fix HTML, CSS and React website issues.
            </p>
          </div>
        </div>

        <h2>Projects</h2>

        <div className="projects">
          <div className="card">
            <h3>Portfolio Website</h3>
            <p>
              Modern portfolio website built using React and Vite.
            </p>
          </div>

          <div className="card">
            <h3>Gym Website</h3>
            <p>
              Responsive fitness website with modern UI.
            </p>
          </div>

          <div className="card">
            <h3>AI Chat App</h3>
            <p>
              ChatGPT-inspired chatbot interface built with React.
            </p>
          </div>
        </div>

        <h2>Why Choose Me?</h2>

        <div className="projects">
          <div className="card">
            <h3>⚡ Fast Delivery</h3>
            <p>Projects completed on time.</p>
          </div>

          <div className="card">
            <h3>🎯 Quality Work</h3>
            <p>Clean and professional coding standards.</p>
          </div>

          <div className="card">
            <h3>📱 Responsive Design</h3>
            <p>Works perfectly on mobile and desktop.</p>
          </div>
        </div>

        <h2>Contact Me</h2>

        <div className="contact">
          <p>📧 Email: anuragmeena9800@gmail.com</p>
          <p>📍 Rajasthan, India</p>

          <br />

          <a
            href="https://wa.me/918949210982"
            target="_blank"
            rel="noreferrer"
            className="contact-btn"
          >
            WhatsApp Me
          </a>

          <br />
          <br />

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