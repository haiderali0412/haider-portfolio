
import React, { useState } from "react";
import "./App.css";

const profile = {
  name: "SHAIK HAIDER ALI SAHEB",
  role: "Python Full Stack Developer",
  email: "sshaik0059@gmail.com",
  phone: "+91 76808 11678",
  whatsapp: "917680811678",
  location: "Hyderabad, Telangana, India",
  linkedin: "https://www.linkedin.com/in/shaikhaideralisaheb/",
  github: "https://github.com/haiderali0412",
  hackerrank: "https://www.hackerrank.com/profile/sshaik0059",
  leetcode: "https://leetcode.com/u/Haider15/",
};

const skills = [
  { name: "Python", category: "Programming" },
  { name: "HTML5", category: "Frontend" },
  { name: "CSS", category: "Frontend" },
  { name: "JavaScript", category: "Frontend" },
  { name: "React.js", category: "Frontend" },
  { name: "Bootstrap", category: "Frontend" },
  { name: "Django", category: "Backend" },
  { name: "MySQL", category: "Database" },
  { name: "SQL", category: "Database" },
  { name: "DSA", category: "Programming" },
];

const projects = [
  {
    number: "01",
    title: "TeamForge – Hackathon Team Finder",
    category: "Full Stack Web Application",
    description:
      "A Django-based platform that helps students create projects, explore opportunities and connect with potential teammates.",
    features: [
      "User registration and authentication",
      "Student profiles and project management",
      "Duplicate application prevention",
      "Team capacity validation",
      "Accept/reject workflow and notifications",
    ],
    tech: ["Python", "Django", "MySQL", "HTML", "CSS", "Bootstrap"],
    github: "https://github.com/haiderali0412",
  },
  {
    number: "02",
    title: "Enterprise Financial Data Reconciliation",
    category: "Database Project",
    description:
      "A SQL-based system designed to compare company, bank and payment gateway transaction records.",
    features: [
      "Transaction matching",
      "Duplicate record identification",
      "Amount discrepancy detection",
      "Exception handling for unmatched records",
    ],
    tech: ["MySQL", "SQL"],
    github: "https://github.com/haiderali0412/financial-reconciliation-engine",
  },
  {
    number: "03",
    title: "6T and 8T SRAM Cell Analysis",
    category: "Final Year Engineering Project",
    description:
      "Designed and simulated 6T and 8T SRAM cell configurations and studied their performance.",
    features: [
      "Read and write operation analysis",
      "Data storage and circuit design",
      "Power consumption comparison",
      "Delay and stability analysis",
    ],
    tech: ["Microwind", "VLSI", "Electronics"],
    github: "",
  },
  {
    number: "04",
    title: "Moving Message Display on LCD using 8051",
    category: "Mini Project",
    description:
      "A microcontroller-based project involving scrolling text display on an LCD.",
    features: [
      "8051 microcontroller programming",
      "LCD interfacing",
      "Scrolling message display",
    ],
    tech: ["8051 Microcontroller", "Embedded Systems", "LCD"],
    github: "",
  },
];

const education = [
  {
    title: "B.Tech – Electronics and Communication Engineering",
    institution: "Seshadri Rao Gudlavalleru Engineering College",
    period: "2021 – 2025",
    result: "CGPA: 7.45 / 10",
    file: "/certificates/BTech-Certificate.pdf",
  },
  {
    title: "Intermediate",
    institution: "Narayana Junior College, Gudivada",
    period: "2019 – 2021",
    result: "CGPA: 7.98 / 10",
    file: "/certificates/Intermediate-Certificate.pdf",
  },
  {
    title: "SSC – 10th Standard",
    institution: "Montessori English Medium High School, Gudivada",
    period: "2018 – 2019",
    result: "CGPA: 8.7 / 10",
    file: "/certificates/SSC-Certificate.pdf",
  },
];

const internships = [
  {
    title: "Artificial Intelligence Intern",
    company: "AIMERS Society",
    period: "June 2024 – July 2024",
    description:
      "Gained practical exposure to Artificial Intelligence concepts, applications and emerging technologies through practical learning activities and project-based work.",
    file: "/certificates/AIMERS-Internship.pdf",
  },
  {
    title: "Artificial Intelligence & Machine Learning Intern",
    company: "Smart Bridge & APSCHE",
    period: "October 2024 – March 2025",
    description:
      "Completed an internship under the India Edu Program, supported by Google for Developers and JNTUK. Worked on Trafficintelligence, applying AI and Machine Learning concepts to a traffic-related project.",
    file: "/certificates/SmartBridge-Internship.pdf",
  },
];

const certifications = [
  {
    title: "Software Engineer Intern",
    issuer: "HackerRank",
    detail: "Credential ID: 349C946A6330",
    file: "/certificates/HackerRank-Software-Engineer.pdf",
  },
  {
    title: "Python",
    issuer: "HackerRank",
    detail: "Credential ID: 7FBFFA3D9D1A",
    file: "/certificates/HackerRank-Python.pdf",
  },
  {
    title: "Python Full Stack Development",
    issuer: "V Cube Software Solutions",
    detail: "Python Full Stack training",
    file: "/certificates/Vcube-Python-Full-Stack.pdf",
  },
  {
    title: "IoT Industry Programming",
    issuer: "NPTEL – IIT Kharagpur",
    detail: "Professional certification",
    file: "/certificates/NPTEL-IoT.pdf",
  },
  {
    title: "AI/ML and Python Programming",
    issuer: "AIMERS",
    detail: "Professional certification",
    file: "/certificates/AIMERS-AIML.pdf",
  },
  {
    title: "Python Programming",
    issuer: "APSSDC",
    detail: "Professional certification",
    file: "/certificates/APSSDC-Python.pdf",
  },
];

const navigation = [
  "Home",
  "About",
  "Skills",
  "Education",
  "Experience",
  "Training",
  "Internships",
  "Projects",
  "Certifications",
  "Research",
  "Contact",
];

function SectionTitle({ eyebrow, title, description }) {
  return (
    <div className="section-heading">
      <span className="eyebrow">{eyebrow}</span>
      <h2>{title}</h2>
      {description && <p>{description}</p>}
    </div>
  );
}

function CertificateLink({ file }) {
  return (
    <a
      className="certificate-link"
      href={file}
      target="_blank"
      rel="noreferrer"
    >
      View Certificate ↗
    </a>
  );
}

function App() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <div className="portfolio">
      {/* NAVIGATION */}
      <header className="navbar">
        <a className="logo" href="#home">
          H<span>.</span>
        </a>

        <button
          className="menu-toggle"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle navigation"
        >
          {menuOpen ? "✕" : "☰"}
        </button>

        <nav className={menuOpen ? "nav-links active" : "nav-links"}>
          {navigation.map((item) => (
            <a
              key={item}
              href={`#${item.toLowerCase()}`}
              onClick={() => setMenuOpen(false)}
            >
              {item}
            </a>
          ))}
        </nav>

        <a className="nav-hire" href="#contact">
          Hire Me ↗
        </a>
      </header>

      <main>
        {/* HOME */}
        <section id="home" className="hero section">
          <div className="hero-content">
            <span className="availability">
              <span className="status-dot"></span>
              OPEN TO OPPORTUNITIES
            </span>

            <p className="hero-intro">HELLO, I'M</p>

            <h1>
              SHAIK HAIDER
              <br />
              <span>ALI SAHEB.</span>
            </h1>

            <h2>
              <span>I'm aPython Full Stack Developer</span>
            </h2>

            <p className="hero-description">
              Electronics and Communication Engineering graduate with
              practical experience in Python, Django, MySQL and web
              technologies. Passionate about building useful applications
              and developing reliable software solutions.
            </p>

            <div className="hero-buttons">
              <a href="#projects" className="btn btn-primary">
                Explore My Work ↗
              </a>
              <a
                href="/resume/Haider-Resume.pdf"
                className="btn btn-outline"
                target="_blank"
                rel="noreferrer"
              >
                View Resume ↓
              </a>
            </div>

            <div className="hero-socials">
              <a href={profile.github} target="_blank" rel="noreferrer">
                GitHub ↗
              </a>
              <a href={profile.linkedin} target="_blank" rel="noreferrer">
                LinkedIn ↗
              </a>
              <a href={profile.hackerrank} target="_blank" rel="noreferrer">
                HackerRank ↗
              </a>
            </div>
          </div>

          <div className="hero-visual">
            <div className="orbit orbit-one"></div>
            <div className="orbit orbit-two"></div>
            <div className="hero-card">
              <div className="code-top">
                <span></span>
                <span></span>
                <span></span>
                <p>developer.py</p>
              </div>
              <div className="code-content">
                <p><span className="code-purple">class</span> Developer:</p>
                <p className="indent">
                  name = <span className="code-green">"Haider"</span>
                </p>
                <p className="indent">
                  role = <span className="code-green">"Full Stack Developer"</span>
                </p>
                <p className="indent">
                  skills = [
                </p>
                <p className="indent2 code-green">"Python", "Django",</p>
                <p className="indent2 code-green">"React", "MySQL"</p>
                <p className="indent">]</p>
                <p className="indent">
                  passion = <span className="code-green">"Building solutions"</span>
                </p>
                <br />
                <p className="code-comment"># Always learning. Always building.</p>
              </div>
              <div className="code-footer">
                <span>● Available for opportunities</span>
                <span>India</span>
              </div>
            </div>
            <div className="floating-tag tag-one">{"<Python />"}</div>
            <div className="floating-tag tag-two">{"{ React }"}</div>
          </div>
        </section>

        {/* ABOUT */}
        <section id="about" className="section">
          <SectionTitle
            eyebrow="01 / ABOUT ME"
            title="A little about me."
            description="My background, interests and professional journey."
          />

          <div className="about-grid">
            <div className="about-main">
              <h3>Building my journey in technology.</h3>
              <p>
                I am a 2025 Electronics and Communication Engineering
                graduate from Seshadri Rao Gudlavalleru Engineering College.
                I have six months of apprenticeship experience as a Quality
                Engineer at NCR Atleos, Chennai, where I performed
                end-to-end ATM checks and reported identified issues to the
                manufacturing department.
              </p>
              <p>
                I have been developing my software development skills
                through Python Full Stack training with AI Integration
                and DSA at Vcube Software Solutions. I enjoy working with
                Python, Django, SQL and frontend technologies, and building
                practical applications.
              </p>
              <p>
                I am looking for an opportunity to begin and grow my career
                in software development.
              </p>
            </div>

            <div className="about-stats">
              <div className="stat-card">
                <h3>2025</h3>
                <p>B.Tech Graduate</p>
              </div>
              <div className="stat-card">
                <h3>06</h3>
                <p>Months Apprenticeship</p>
              </div>
              <div className="stat-card">
                <h3>04</h3>
                <p>Featured Projects</p>
              </div>
              <div className="stat-card">
                <h3>02</h3>
                <p>Internship Experiences</p>
              </div>
            </div>
          </div>
        </section>

        {/* SKILLS */}
        <section id="skills" className="section">
          <SectionTitle
            eyebrow="02 / TECHNICAL SKILLS"
            title="Technologies I work with."
            description="My technical toolkit and areas of learning."
          />

          <div className="skills-grid">
            {["Programming", "Frontend", "Backend", "Database"].map(
              (category) => (
                <div className="skill-category" key={category}>
                  <h3>{category}</h3>
                  <div className="skill-tags">
                    {skills
                      .filter((skill) => skill.category === category)
                      .map((skill) => (
                        <span key={skill.name}>{skill.name}</span>
                      ))}
                  </div>
                </div>
              )
            )}
          </div>
        </section>

        {/* EDUCATION */}
        <section id="education" className="section">
          <SectionTitle
            eyebrow="03 / EDUCATION"
            title="My academic journey."
            description="My educational qualifications and supporting documents."
          />

          <div className="timeline">
            {education.map((item, index) => (
              <div className="timeline-item" key={item.title}>
                <div className="timeline-dot"></div>
                <div className="timeline-card">
                  <span className="timeline-number">0{index + 1}</span>
                  <span className="timeline-period">{item.period}</span>
                  <h3>{item.title}</h3>
                  <p>{item.institution}</p>
                  <strong>{item.result}</strong>
                  <CertificateLink file={item.file} />
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* EXPERIENCE */}
        <section id="experience" className="section">
          <SectionTitle
            eyebrow="04 / EXPERIENCE"
            title="Professional experience."
            description="Practical experience in a professional working environment."
          />

          <div className="experience-card">
            <div className="experience-top">
              <div>
                <span className="eyebrow">APPRENTICESHIP</span>
                <h3>Quality Engineer</h3>
                <h4>NCR Atleos Corporation · Chennai</h4>
              </div>
              <span className="experience-duration">6 Months</span>
            </div>
            <p>
              Worked on quality testing activities involving ATMs and
              end-to-end checks.
            </p>
            <ul>
              <li>Performed end-to-end checks of ATMs as part of quality testing.</li>
              <li>
                Identified issues during testing and reported them to the
                manufacturing department for corrective action.
              </li>
            </ul>
          </div>
        </section>


{/* TRAINING */}
<section id="training" className="section">
  <SectionTitle
    eyebrow="05 / PROFESSIONAL TRAINING"
    title="Professional training."
    description="Six months of structured technical training and practical skill development."
  />

  <div className="experience-card">
    <div className="experience-top">
      <div>
        <span className="eyebrow">TECHNICAL TRAINING</span>
        <h3>Python Full Stack Development</h3>
        <h4>V Cube Software Solutions Pvt. Ltd.</h4>
      </div>

      <span className="experience-duration">6 Months</span>
    </div>

    <p>
      Python Full Stack with AI Integration & DSA.
      Developing practical skills in programming,
      web development and problem-solving.
    </p>

    <ul>
      <li>Python programming and problem-solving.</li>
      <li>HTML, CSS and JavaScript for web development.</li>
      <li>Full Stack Development and AI Integration.</li>
      <li>Data Structures and Algorithms (DSA).</li>
    </ul>

    <p>
      <strong>Training Period:</strong> July 2026 – January 2027
    </p>
  </div>
</section>



        {/* INTERNSHIPS */}
        <section id="internships" className="section">
          <SectionTitle
            eyebrow="06 / INTERNSHIPS"
            title="Learning through experience."
            description="My internship experiences and practical exposure."
          />

          <div className="card-grid">
            {internships.map((item) => (
              <article className="info-card" key={item.title}>
                <span className="card-label">INTERNSHIP</span>
                <h3>{item.title}</h3>
                <h4>{item.company}</h4>
                <span className="card-date">{item.period}</span>
                <p>{item.description}</p>
                <CertificateLink file={item.file} />
              </article>
            ))}
          </div>
        </section>

        {/* PROJECTS */}
        <section id="projects" className="section">
          <SectionTitle
            eyebrow="07 / PROJECTS"
            title="Things I've built."
            description="Practical projects that demonstrate my technical learning and problem-solving."
          />

          <div className="projects-grid">
            {projects.map((project) => (
              <article className="project-card" key={project.number}>
                <div className="project-top">
                  <span className="project-number">{project.number}</span>
                  <span className="project-category">{project.category}</span>
                </div>
                <h3>{project.title}</h3>
                <p>{project.description}</p>

                <div className="project-features">
                  {project.features.map((feature) => (
                    <div key={feature}>✓ {feature}</div>
                  ))}
                </div>

                <div className="project-tech">
                  {project.tech.map((tech) => (
                    <span key={tech}>{tech}</span>
                  ))}
                </div>

                {project.github && (
                  <a
                    className="project-link"
                    href={project.github}
                    target="_blank"
                    rel="noreferrer"
                  >
                    Explore GitHub ↗
                  </a>
                )}
              </article>
            ))}
          </div>
        </section>

        {/* CERTIFICATIONS */}
        <section id="certifications" className="section">
          <SectionTitle
            eyebrow="08 / CERTIFICATIONS"
            title="Credentials and achievements."
            description="Professional certifications and learning achievements."
          />

          <div className="cert-grid">
            {certifications.map((item, index) => (
              <article className="cert-card" key={item.title}>
                <div className="cert-icon">✧</div>
                <span className="card-label">CERTIFICATE 0{index + 1}</span>
                <h3>{item.title}</h3>
                <p>{item.issuer}</p>
                <small>{item.detail}</small>
                <CertificateLink file={item.file} />
              </article>
            ))}
          </div>
        </section>

        {/* RESEARCH */}
       
          <section id="research" className="section">
            <div className="section-heading">
               <span className="section-tag">09 / RESEARCH PUBLICATIONS</span>
                <h2>Research & Publications</h2>
                <p>Academic research, published papers and achievements.</p>
            </div>

          <div className="publication-card">
             <h3>Design and Performance Analysis of Power Gating Based 6T and 8T SRAM Cell</h3>
             <p>Published in Industrial Engineering Journal, Volume 54, Issue 4, April 2025.</p>

            <div className="publication-links">

               <a
                href="/certificates/Research-Publication-Certificate.pdf"
                target="_blank"
                rel="noopener noreferrer"
              >
                View Publication Certificate ↗
              </a>
            </div>
          </div>
          </section>


        {/* CONTACT */}
        <section id="contact" className="section">
          <SectionTitle
            eyebrow="10 / CONTACT"
            title="Let's work together."
            description="Have an opportunity or want to discuss a project? Feel free to contact me."
          />

          <div className="contact-grid">
            <div className="contact-message">
              <h3>Let's build something meaningful.</h3>
              <p>
                I am open to entry-level software development opportunities
                and opportunities to learn, contribute and grow.
              </p>
              
             
              
              <a
                href="https://mail.google.com/mail/u/0/?view=cm&fs=1&to=sshaik0059@gmail.com&su=Job%20Opportunity%20-%20Portfolio%20Enquiry"
                target="_blank"
                rel="noopener noreferrer"
                className="email-cta">
                <span>Send Me an Email</span>
                <span>↗</span>
              </a>



            </div>


            <div className="contact-links">
              {/* EMAIL */}
              <a href="https://mail.google.com/mail/u/0/?view=cm&fs=1&to=sshaik0059@gmail.com"
                target="_blank"
                rel="noopener noreferrer"
                className="contact-item">
                <span>✉</span>
                <div>
                  <small>EMAIL</small>
                  <strong>sshaik0059@gmail.com</strong>
                </div>
                  <b>↗</b>
              </a>

              {/* LINKEDIN */}
              <a href={profile.linkedin} target="_blank" rel="noreferrer" className="contact-item">
                <span>in</span>
                <div>
                  <small>LINKEDIN</small>
                  <strong>Connect professionally</strong>
                </div>
                <b>↗</b>
              </a>

              {/* GITHUB */}
              <a href={profile.github} target="_blank" rel="noreferrer" className="contact-item">
                <span>⌘</span>
                <div>
                  <small>GITHUB</small>
                  <strong>Explore my repositories</strong>
                </div>
                <b>↗</b>
              </a>

              {/* HACKERRANK */}
              <a href={profile.hackerrank} target="_blank" rel="noreferrer" className="contact-item">
               <span>H</span>
               <div>
                 <small>HACKERRANK</small>
                 <strong>View coding profile</strong>
                </div>
                <b>↗</b>
              </a>

              {/* LEETCODE */}
              <a href={profile.leetcode} target="_blank" rel="noreferrer" className="contact-item">
                <span>LC</span>
                <div>
                  <small>LEETCODE</small>
                  <strong>View problem-solving profile</strong>
                </div>
                <b>↗</b>
              </a>
            </div>


              <a
                href={`https://wa.me/${profile.whatsapp}`}
                target="_blank"
                rel="noreferrer"
                className="contact-item whatsapp"
              >
                <span>◉</span>
                <div>
                  <small>WHATSAPP</small>
                  <strong>Message me directly</strong>
                </div>
                <b>↗</b>
              </a>
            </div>
          
          </section>
        </main>

      {/* FOOTER */}
      <footer className="footer">
        <a className="logo" href="#home">H<span>.</span></a>
        <p>Designed and developed by {profile.name}.</p>
        <a href="#home">Back to top ↑</a>
      </footer>

      <a
        className="floating-whatsapp"
        href="https://wa.me/917680811678?text=Hello%20Haider%2C%20I%20visited%20your%20portfolio%20and%20would%20like%20to%20discuss%20a%20job%20opportunity."
        target="_blank"
        rel="noopenernoreferrer"
        aria-label="Chat with me on WhatsApp"
      >
        ◉
      </a>
    </div>
  );
}

export default App;

