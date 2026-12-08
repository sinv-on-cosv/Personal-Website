const projects = [
  {
    title: 'Exploring & Extending xv6 Kernel',
    category: 'Systems Engineering',
    description:
      'Extended the xv6 kernel with demand paging, copy-on-write fork and weighted scheduling to improve memory and CPU utilisation.',
    technologies: ['C', 'xv6', 'Operating Systems']
  },
  {
    title: 'Compiler from Scratch',
    category: 'Programming Languages',
    description:
      'Built a compiler supporting lexical analysis, parsing and AST-based intermediate code generation.',
    technologies: ['Lex', 'Yacc', 'AST', 'TAC']
  },
  {
    title: 'Phonodigit Transcriber',
    category: 'Machine Learning',
    description:
      'Developed a speech recognition application that converts spoken digits into text using audio feature extraction and machine learning.',
    technologies: ['Python', 'MFCC', 'SVM', 'KNN']
  },
  {
    title: 'Expense Splitter',
    category: 'Full-Stack Development',
    description:
      'Built a full-stack application that simplifies shared expense management, balance tracking and settlements.',
    technologies: ['React', 'Node.js', 'PostgreSQL']
  },
  {
    title: 'Custom GPT Construction',
    category: 'Artificial Intelligence',
    description:
      'Implemented a language model from scratch using multi-head attention and feed-forward neural networks.',
    technologies: ['Python', 'PyTorch', 'Attention']
  },
  {
    title: 'Minesweeper Cricket',
    category: 'Web Development',
    description:
      'Combined cricket and Minesweeper into an interactive browser-based game with engaging visual feedback.',
    technologies: ['HTML', 'CSS', 'JavaScript']
  }
];

const leadership = [
  {
    title: 'Department Academic Mentor',
    description: 'Guiding 6 undergraduates through their academic and professional journeys.'
  },
  {
    title: 'Wellness Coordinator',
    description: 'Facilitated student wellbeing and leadership initiatives.'
  },
  {
    title: 'Operating Systems Mentor',
    description: 'Mentored 10 students through the Summer of Science programme.'
  },
  {
    title: 'Teaching Assistant — CS 101',
    description: 'Guided 20 students in learning computer programming.'
  }
];

function TechTags({ items }) {
  return (
    <div className="tech-tags">
      {items.map((item) => (
        <span key={item}>{item}</span>
      ))}
    </div>
  );
}

function Work() {
  return (
    <main className="work-page">

      {/* PAGE INTRO */}

      <section className="page-intro">
        <p className="identity">
          MY PROFESSIONAL JOURNEY
        </p>

        <h1>Turning ideas into impact.</h1>

        <p>
          Exploring technology through building,
          experimenting and solving meaningful problems.
        </p>
      </section>


      {/* NVIDIA PLACEMENT */}

      <section className="incoming-role">

        <img
          src="/logos/nvidia.png"
          alt="NVIDIA logo"
          className="company-logo"
        />

        <div>
          <p className="incoming-label">INCOMING</p>

          <h2>NVIDIA</h2>

          <p className="incoming-title">
            System Software Engineer
          </p>
        </div>

      </section>


      {/* PROFESSIONAL EXPERIENCE */}

      <section className="work-section">

        <h2>Experience.</h2>

        <article className="compact-experience">

          <div className="company-header">

            <img
              src="/logos/microsoft.png"
              alt="Microsoft logo"
              className="company-logo"
            />

            <div>
              <h2>Microsoft</h2>

              <p>
                Software Engineering Intern
                · May – Jul 2026
              </p>
            </div>

          </div>

          <h3>AI-Native Regression Testing Framework</h3>

          <p className="project-description">
            Architected a self-healing, multi-agent
            framework that transforms natural-language
            test scenarios into cross-platform UI
            automation, reducing manual QA effort through
            intelligent testing and cloud orchestration.
          </p>

          <TechTags
            items={[
              'Agentic AI',
              'UI Automation',
              'CI/CD',
              'Cloud Computing'
            ]}
          />

        </article>


        <article className="compact-experience">

          <div className="company-header">
            <div>
              <h2>Optiver</h2>
              <p>FutureFocus · June 2025</p>
            </div>
          </div>

          <h3>Trading & Research</h3>

          <p className="project-description">
            Selected for a competitive programme
            exploring market-making, arbitrage and
            quantitative trading through hands-on
            market simulations.
          </p>

          <TechTags
            items={[
              'Market Making',
              'Quantitative Trading',
              'Arbitrage'
            ]}
          />

        </article>

      </section>


      {/* SELECTED PROJECTS */}

      <section className="work-section">

        <h2>Selected projects.</h2>

        <div className="projects-grid">

          {projects.map((project) => (

            <article
              className="project-card"
              key={project.title}
            >

              <p className="project-category">
                {project.category}
              </p>

              <h3>{project.title}</h3>

              <p className="project-description">
                {project.description}
              </p>

              <TechTags items={project.technologies} />

            </article>

          ))}

        </div>

      </section>


      {/* LEADERSHIP AND MENTORSHIP */}

      <section className="work-section">

        <h2>Beyond engineering.</h2>

        <div className="compact-leadership">

          {leadership.map((role) => (

            <article
              className="compact-leadership-card"
              key={role.title}
            >

              <h3>{role.title}</h3>

              <p>{role.description}</p>

            </article>

          ))}

        </div>

      </section>


      {/* RESUME DOWNLOAD */}

      <section className="resume-banner">

        <h2>Explore my complete profile.</h2>

        <p>
          A closer look at my experience,
          education and technical capabilities.
        </p>

        <a
          href="/resume.pdf"
          className="resume-button"
          download
        >
          Download résumé ↓
        </a>

      </section>

    </main>
  );
}

export default Work;