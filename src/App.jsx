
import { motion } from "framer-motion";
import {
  CodeXml,
  Users,
  Mail,
  ArrowUpRight,
  Download,
  Code2,
  Database,
  BrainCircuit,
  ChartNoAxesCombined,
  FileText,
  ExternalLink
} from "lucide-react";

import "./App.css";

const resume = "https://atharva-personal-portfolio.vercel.app/Atharva_Patil_Resume%20(3)%20(1).pdf";

const skills = [
  "Python",
  "SQL",
  "Pandas",
  "NumPy",
  "Machine Learning",
  "Scikit-learn",
  "Matplotlib",
  "Seaborn",
  "Streamlit",
  "MySQL",
  "Git & GitHub",
  "Data Analysis"
];

const projects = [
  {
    title: "ChurnGuard",
    subtitle: "Customer Churn Intelligence",
    description:
      "Developed a machine learning-based customer churn prediction platform with customer risk classification, retention recommendations and interactive analytics.",
    technologies: "Python · Streamlit · Pandas · Scikit-learn · Plotly",
    github: "https://github.com/atharvapatil1710-create"
  },
  {
    title: "E-commerce Sales Analysis",
    subtitle: "Business Intelligence Dashboard",
    description:
      "Analyzed Superstore sales data to discover business insights, customer purchasing patterns, regional performance and profit trends using interactive visualizations.",
    technologies: "Python · Pandas · NumPy · Plotly · Streamlit",
    github: "https://github.com/atharvapatil1710-create"
  },
  {
    title: "Unemployment Analysis",
    subtitle: "Data Analysis Project",
    description:
      "Explored unemployment trends across India, cleaned datasets and analyzed changes over time, including the impact of COVID-19.",
    technologies: "Python · Pandas · Matplotlib · Seaborn",
    github: "https://github.com/atharvapatil1710-create"
  },
  {
    title: "Iris Flower Classification",
    subtitle: "Machine Learning Project",
    description:
      "Built a KNN classification model to predict iris flower species using four measurements and evaluated its performance.",
    technologies: "Python · Pandas · Scikit-learn · Matplotlib",
    github: "https://github.com/atharvapatil1710-create"
  }
];

function App() {
  return (
    <>
      <nav className="navbar">
        <div className="container nav-container">
          <a href="#home" className="logo">
            Atharva.
          </a>

          <ul className="nav-links">
            <li><a href="#home">Home</a></li>
            <li><a href="#about">About</a></li>
            <li><a href="#skills">Skills</a></li>
            <li><a href="#projects">Projects</a></li>
            <li><a href="#contact">Contact</a></li>
          </ul>
        </div>
      </nav>

      <main>
        <section className="hero" id="home">
          <div className="container hero-content">
            <motion.div
              initial={{ opacity: 0, y: 25 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7 }}
            >
              <span className="hero-tag">
                COMPUTER ENGINEERING STUDENT
              </span>

              <h1>
                Hi, I'm <span>Atharva Patil.</span>
                <br />
                I turn data into insights.
              </h1>

              <p>
                I'm a Computer Engineering student passionate about
                Data Science, Machine Learning, Python and SQL.
                I enjoy building practical projects and solving
                real-world problems through data.
              </p>

              <div className="hero-buttons">
                <a href="#projects" className="btn btn-primary">
                  Explore Projects <ArrowUpRight size={18} />
                </a>

                <a
                  href={resume}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-outline"
                >
                  <FileText size={18} /> View Resume
                </a>

                <a
                  href={resume}
                  download="Atharva_Patil_Resume.pdf"
                  className="btn btn-outline"
                >
                  <Download size={18} /> Download Resume
                </a>
              </div>
            </motion.div>
          </div>
        </section>

        <section id="about">
          <div className="container">
            <span className="section-tag">GET TO KNOW ME</span>
            <h2 className="section-heading">About Me</h2>

            <div className="about-content">
              <div className="about-text">
                <p>
                  I'm a third-year B.E. Computer Engineering student
                  at Terna Engineering College, Mumbai University.
                  My interests lie in Data Science, Data Analytics
                  and Machine Learning.
                </p>

                <br />

                <p>
                  I work with Python, SQL and data science libraries
                  to clean data, perform exploratory analysis,
                  build machine learning models and create
                  interactive dashboards.
                </p>

                <br />

                <p>
                  My goal is to continuously improve my technical
                  skills and build meaningful projects that solve
                  practical problems.
                </p>
              </div>

              <div className="about-card">
                <Code2 size={30} color="#a78bfa" />
                <h3>My Focus</h3>
                <p>
                  Data Science, Machine Learning, Data Analytics
                  and continuous learning.
                </p>
              </div>
            </div>
          </div>
        </section>

        <section id="skills">
          <div className="container">
            <span className="section-tag">WHAT I WORK WITH</span>
            <h2 className="section-heading">Technical Skills</h2>

            <p className="section-description">
              Technologies and tools I use while learning and
              building data-driven projects.
            </p>

            <div className="skills-grid">
              {skills.map((skill, index) => (
                <motion.div
                  className="skill-card"
                  key={skill}
                  initial={{ opacity: 0, y: 15 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.04 }}
                >
                  <Code2 size={23} />
                  <p>{skill}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        <section id="projects">
          <div className="container">
            <span className="section-tag">MY RECENT WORK</span>
            <h2 className="section-heading">Featured Projects</h2>

            <p className="section-description">
              A selection of projects where I apply programming,
              data analysis and machine learning concepts.
            </p>

            <div className="projects-grid">
              {projects.map((project, index) => (
                <motion.div
                  className="project-card"
                  key={project.title}
                  initial={{ opacity: 0, y: 25 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                >
                  <ChartNoAxesCombined
                    size={28}
                    color="#a78bfa"
                  />

                  <h3>{project.title}</h3>
                  <p><strong>{project.subtitle}</strong></p>
                  <p>{project.description}</p>

                  <p className="project-tech">
                    {project.technologies}
                  </p>

                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    GitHub Profile <ArrowUpRight size={17} />
                  </a>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        <section id="contact">
          <div className="container">
            <div className="contact-card">
              <span className="section-tag">LET'S CONNECT</span>
              <h2 className="section-heading">
                Have an opportunity in mind?
              </h2>

              <p>
                I'm open to internship opportunities and
                collaborations in Data Science, Data Analytics
                and AI/ML. Feel free to connect with me.
              </p>

              <div className="contact-links">
                <a href="mailto:atharvapatil1710@gmail.com">
                  <Mail size={19} /> Email Me
                </a>

                <a
                  href="https://linkedin.com/in/atharva-patil-610612349"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <Users size={19} /> LinkedIn
                </a>

                <a
                  href="https://github.com/atharvapatil1710-create"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <CodeXml size={19} /> GitHub
                </a>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer>
        <div className="container">
          <p>
            © {new Date().getFullYear()} Atharva Patil.
            Built with React.
          </p>
        </div>
      </footer>
    </>
  );
}

export default App;
