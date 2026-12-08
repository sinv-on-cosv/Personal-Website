import { Link } from 'react-router-dom';

function Home() {
  return (
    <main>

      <section className="hero">

        <div className="hero-content">

          <p className="identity">
            BUILDER. LEARNER. MENTOR.
          </p>

          <h1 className="hero-name">
            Tanvi Jaishankar.
          </h1>

          <h2 className="hero-headline">
            Building my future.
            <br />
            <span>Helping you navigate yours.</span>
          </h2>

          <p className="hero-description">
            A final-year Computer Science undergraduate
            at IIT Bombay, passionate about technology,
            continuous learning and sharing the experiences
            that have shaped my journey.
          </p>

        </div>

        <div className="hero-image">
          <img
            src="/portrait.jpg"
            alt="Tanvi Jaishankar"
          />
        </div>

      </section>

      <section className="credibility-strip">
        <span>IIT Bombay</span>
      </section>

      <section className="explore-section">

        <Link
          to="/achievements"
          className="explore-card"
        >
          <span className="card-number">01</span>

          <h2>My achievements.</h2>

          <p>
            Milestones that have shaped my academic
            and personal journey.
          </p>

          <span className="card-link">
            Explore achievements ↗
          </span>
        </Link>

        <Link
          to="/work"
          className="explore-card"
        >
          <span className="card-number">02</span>

          <h2>My work.</h2>

          <p>
            Experiences, ideas and projects
            brought to life.
          </p>

          <span className="card-link">
            Explore my work ↗
          </span>
        </Link>

      </section>

      <footer className="footer">
        © {new Date().getFullYear()} Tanvi Jaishankar
      </footer>

    </main>
  );
}

export default Home;