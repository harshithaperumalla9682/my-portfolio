const links = {
  email: "https://mail.google.com/mail/?view=cm&fs=1&to=harshithaperumalla9682@gmail.com",
  github: "https://github.com/harshithaperumalla9682",
  linkedin: "https://www.linkedin.com/in/harshitha-perumalla-313696376",
  resume: "/Harshitha_Resume.pdf",
};

const skills = [
  { title: "Languages & Core", items: ["Python", "Java", "SQL", "DSA", "OOP"] },
  { title: "Web Development", items: ["HTML5", "CSS3", "React.js", "Vite", "Node.js", "Express.js"] },
  { title: "Data, ML & Tools", items: ["MongoDB", "MySQL", "Supervised Learning", "Unsupervised Learning", "VS Code", "Android Studio"] },
];

const projects = [
  {
    tag: "Full-stack",
    title: "Food Recipe Management System",
    bullets: [
      "Built a full-stack recipe app with React.js, Node.js, Express.js and MongoDB.",
      "Added JWT authentication and bcrypt password hashing for secure login and authorization.",
      "Created RESTful APIs for recipe CRUD operations, with Multer handling image uploads.",
      "Designed a responsive interface for desktop and mobile.",
    ],
    tech: ["React.js", "Node.js", "Express.js", "MongoDB", "JWT", "Multer"],
    github: "https://github.com/harshithaperumalla9682/food-blog",
    demo: "",
  },
  {
    tag: "Machine Learning",
    title: "House Price Prediction System",
    bullets: [
      "Built an end-to-end ML app that predicts house prices from size, rooms, offers, brick type and neighborhood, using Python, Pandas and Scikit-learn.",
      "Trained and compared 7 regression models with 5-fold cross-validation. Ridge Regression performed best with an R² of 0.81 and an average error of about $8,900.",
      "Created a preprocessing pipeline for missing values, feature scaling and one-hot encoding, and saved the trained models for reuse.",
      "Developed a responsive Flask web app with a model selector and deployed it on Vercel.",
    ],
    tech: ["Python", "Pandas", "Scikit-learn", "Flask", "Matplotlib", "Vercel"],
    github: "https://github.com/harshithaperumalla9682/house-price-prediction",
    demo: "https://house-price-prediction-ruddy-tau.vercel.app",
  },
  {
    tag: "Data Analysis",
    title: "Student Data Analysis Dashboard",
    bullets: [
      "Analysed a dataset of 395 students with Python and Pandas: cleaned the data, checked for missing values and calculated averages and maximums.",
      "Used correlation analysis to find that past failures, absences and the goal of higher education are strongly linked to passing. The overall pass rate was 67.1%.",
      "Created charts with Matplotlib, including pass rates by study time, past failures and absences.",
      "Built an interactive Streamlit dashboard with filters, live summary metrics and a downloadable data table.",
    ],
    tech: ["Python", "Pandas", "Matplotlib", "Streamlit"],
    github: "https://github.com/harshithaperumalla9682/student-data-analysis",
    demo: "",
  },
  {
    tag: "Frontend",
    title: "YouTube Clone",
    bullets: [
      "Built a YouTube-inspired video streaming app with React.js and Vite.",
      "Implemented video search, category filtering and dynamic rendering using REST APIs.",
      "Made reusable React components for easier maintenance and scaling.",
      "Responsive on desktop, tablet and mobile, with fast builds and HMR from Vite.",
    ],
    tech: ["React.js", "Vite", "REST APIs", "CSS3"],
    github: "https://github.com/harshithaperumalla9682/you-tube-clone",
    demo: "",
  },
];

const certs = [
  ["Simplilearn", "Image Recognition using Machine Learning"],
  ["IBM", "Machine Learning Using Python"],
  ["Forage", "GenAI Powered Data Analytics Job Simulation"],
  ["NPTEL", "Leadership and Team Effectiveness"],
  ["NPTEL", "E-Business"],
];

export default function Home() {
  return (
    <>
      <header>
        <div className="wrap nav">
          <a className="logo" href="#home"><span>H</span>arshitha<span>.</span></a>
          <div className="links">
            <a href="#about">About</a>
            <a href="#skills">Skills</a>
            <a href="#projects">Projects</a>
            <a href="#certifications">Certifications</a>
            <a href="#contact">Contact</a>
          </div>
          <a className="btn ghost" href="#contact">Let’s Connect</a>
        </div>
      </header>

      <main>
        <section id="home" className="hero-section">
          <div className="wrap">
            <div className="hero">
              <div>
                <p className="label">— Aspiring Software Development Engineer</p>
                <h1>Hi, I’m<br /><span className="accent">Harshitha.</span></h1>
                <p className="lead">
                  I build full-stack web apps with React, Node.js and MongoDB, and I’m exploring
                  machine learning with Python. I’m looking for an SDE role where I can ship real features.
                </p>
                <div className="btns">
                  <a className="btn solid" href="#projects">Explore My Projects ↓</a>
                  <a className="btn ghost" href={links.resume} download>↓ Download Resume</a>
                  <a className="btn" href={links.github} target="_blank" rel="noopener noreferrer">GitHub ↗</a>
                </div>
              </div>
            </div>
            <div className="chips">
              <span>Machine Learning</span><span>Python</span><span>OOPS</span>
            </div>
          </div>
        </section>

        <section id="about">
          <div className="wrap about">
            <div><p className="label">01 / About</p><h2>A little about me.</h2></div>
            <div>
              <p>
                I’m a B.Tech student in Artificial Intelligence and Machine Learning at Vignan’s
                Foundation for Science, Technology & Research, Guntur.
              </p>
              <p className="muted">
                I’ve built full-stack apps with secure authentication, REST APIs and responsive
                interfaces, and I have a solid base in Data Structures & Algorithms, OOP and SQL. I’m
                seeking an SDE role where I can contribute to real-world projects and keep growing as an engineer.
              </p>
              <div className="grid2">
                <div className="card">
                  <small>Education</small>
                  <h3>B.Tech, AI & ML</h3>
                  <small>Jul 2023 – Aug 2027 (Expected)</small>
                  <p style={{ margin: "10px 0 0", fontSize: "1rem" }}>
                    CGPA: <b className="accent">6.74</b>
                  </p>
                </div>
                <div className="card">
                  <small>Built so far</small>
                  <div className="big">4</div>
                  <small>Projects</small>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section id="skills">
          <div className="wrap">
            <p className="label">02 / Skills</p>
            <h2>Technical skills.</h2>
            <div className="skills">
              {skills.map((s) => (
                <div className="card" key={s.title}>
                  <h3>{s.title}</h3>
                  <div className="pills">
                    {s.items.map((i) => <span className="pill" key={i}>{i}</span>)}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section id="projects">
          <div className="wrap">
            <p className="label">03 / Projects</p>
            <h2>Projects I have worked on.</h2>
            <div className="projects">
              {projects.map((p) => (
                <article className="card proj" key={p.title}>
                  <div className="tag">{p.tag}</div>
                  <h3>{p.title}</h3>
                  <ul>{p.bullets.map((b) => <li key={b}>{b}</li>)}</ul>
                  <div className="pills">
                    {p.tech.map((t) => <span className="pill" key={t}>{t}</span>)}
                  </div>
                  <div style={{ display: "flex", gap: "24px", flexWrap: "wrap" }}>
                    <a className="go" href={p.github} target="_blank" rel="noopener noreferrer">View on GitHub ↗</a>
                    {p.demo && (
                      <a className="go" href={p.demo} target="_blank" rel="noopener noreferrer">Live Demo ↗</a>
                    )}
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="certifications">
          <div className="wrap">
            <p className="label">04 / Certifications</p>
            <h2>Certifications & achievements.</h2>
            {certs.map(([org, name]) => (
              <div className="card cert" key={name}><b>{org}</b> {name}</div>
            ))}
          </div>
        </section>

        <section id="contact" className="last">
          <div className="wrap">
            <p className="label">05 / Contact</p>
            <h2>Let’s connect.</h2>
            <p className="muted contact-text">
              I’m interested in Software Development Engineer internships. Feel free to reach out.
            </p>
            <div className="btns">
              <a className="btn solid" href={links.email} target="_blank" rel="noopener noreferrer">Email Me</a>
              <a className="btn" href={links.github} target="_blank" rel="noopener noreferrer">GitHub</a>
              <a className="btn" href={links.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn</a>
              <a className="btn" href={links.resume} download>Resume</a>
            </div>
          </div>
        </section>
      </main>

      <footer>© 2026 Harshitha Perumalla</footer>
    </>
  );
}