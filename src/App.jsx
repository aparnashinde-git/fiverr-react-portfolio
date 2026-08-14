function App() {
  return (
    <div>
      <nav className="navbar">
        <h2>Aparna<span>.</span></h2>

        <div className="nav-links">
          <a href="#home">Home</a>
          <a href="#services">Services</a>
          <a href="#about">About</a>
          <a href="#contact">Contact</a>
        </div>

        <button>Hire Me</button>
      </nav>

      <section className="hero" id="home">
        <div className="hero-content">
          <p className="tagline">FRONTEND DEVELOPER</p>

          <h1>
            I build modern & responsive
            <span> React websites</span>
          </h1>

          <p className="description">
            I create clean, responsive and user-friendly websites
            using React.js, JavaScript, HTML and CSS.
          </p>

          <div className="buttons">
            <button>View My Work</button>
            <button className="outline">Contact Me</button>
          </div>
        </div>

        <div className="hero-card">
          <div className="code-box">
            <p>&lt;Developer /&gt;</p>
            <p>React.js</p>
            <p>JavaScript</p>
            <p>Responsive UI</p>
          </div>
        </div>
      </section>

      <section className="services" id="services">
        <h2>My Services</h2>

        <div className="service-container">
          <div className="service-card">
            <h3>React Development</h3>
            <p>
              Modern React websites with reusable components
              and clean code.
            </p>
          </div>

          <div className="service-card">
            <h3>Responsive Design</h3>
            <p>
              Mobile-friendly websites that work across
              different screen sizes.
            </p>
          </div>

          <div className="service-card">
            <h3>UI Development</h3>
            <p>
              Clean and professional user interfaces using
              HTML, CSS and JavaScript.
            </p>
          </div>
        </div>
      </section>
      <section className="portfolio" id="portfolio">
        <h2>My Recent Work</h2>

        <div className="portfolio-container">

          <div className="project-card">
            <div className="project-image">IMS</div>
            <div className="project-content">
              <h3>Invoice Management System</h3>
              <p>
                A responsive invoice management application with
                reusable React components and API integration.
              </p>

              <div className="tech">
                <span>React</span>
                <span>JavaScript</span>
                <span>API</span>
              </div>

              <button>View Project</button>
            </div>
          </div>

          <div className="project-card">
            <div className="project-image">SHOP</div>
            <div className="project-content">
              <h3>E-commerce Website</h3>
              <p>
                Modern responsive shopping website with product
                listing, filtering and user-friendly UI.
              </p>

              <div className="tech">
                <span>React</span>
                <span>CSS</span>
                <span>JavaScript</span>
              </div>

              <button>View Project</button>
            </div>
          </div>

          <div className="project-card">
            <div className="project-image">DASH</div>
            <div className="project-content">
              <h3>Admin Dashboard</h3>
              <p>
                Clean dashboard interface with reusable components,
                tables and responsive layouts.
              </p>

              <div className="tech">
                <span>React</span>
                <span>Bootstrap</span>
                <span>API</span>
              </div>

              <button>View Project</button>
            </div>
          </div>

        </div>
      </section>
      <section className="contact" id="contact">
        <h2>Let's Work Together</h2>
        <p>Have a project in mind? Let's build it together.</p>
        <button>Contact Me</button>
      </section>

      <footer>
        <p>© 2026 Aparna. All rights reserved.</p>
      </footer>
    </div>
  );
}

export default App;