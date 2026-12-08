const competitiveExams = [
  {
    exam: 'JEE Advanced 2022',
    result: 'AIR 453',
    description: 'Joint Entrance Examination Advanced'
  },
  {
    exam: 'JEE Main 2022',
    result: 'AIR 259',
    description: 'Joint Entrance Examination Main'
  },
  {
    exam: 'KVPY SX',
    result: 'AIR 619',
    description: 'Kishore Vaigyanik Protsahan Yojana'
  },
  {
    exam: 'NTSE',
    result: 'Qualified',
    description: 'National Talent Search Examination'
  }
];

const boardExams = [
  {
    exam: 'CBSE Class X',
    result: '97.8%',
    description: '489 / 500'
  },
  {
    exam: 'CBSE Class XII',
    result: '98.4%',
    description: '492 / 500'
  }
];

function AchievementCard({ exam, result, description }) {
  return (
    <article className="achievement-card">
      <p className="achievement-label">{exam}</p>
      <h3 className="achievement-result">{result}</h3>
      <p className="achievement-description">
        {description}
      </p>
    </article>
  );
}

function Achievements() {
  return (
    <main className="achievements-page">

      <section className="page-intro">

        <p className="identity">
          MY JOURNEY
        </p>

        <h1>Milestones that shaped me.</h1>

        <p>
          A collection of academic milestones that
          reflect years of curiosity, dedication
          and continuous learning.
        </p>

      </section>

      <section className="education-banner">
        <p className="education-label">
          CURRENT EDUCATION
        </p>

        <h2>Indian Institute of Technology Bombay</h2>

        <p>
          B.Tech in Computer Science and Engineering
        </p>

        <p>Final-year undergraduate</p>
      </section>

      <section className="achievement-section">

        <h2>Competitive examinations</h2>

        <div className="achievement-grid">
          {competitiveExams.map((item) => (
            <AchievementCard
              key={item.exam}
              {...item}
            />
          ))}
        </div>

      </section>

      <section className="achievement-section">

        <h2>School academics</h2>

        <div className="achievement-grid">
          {boardExams.map((item) => (
            <AchievementCard
              key={item.exam}
              {...item}
            />
          ))}
        </div>

      </section>

      <section className="achievement-section">

        <h2>Perfect scores — Class XII</h2>

        <div className="perfect-score-grid">
          {['Computer Science', 'Physics', 'Chemistry']
            .map((subject) => (
              <div className="perfect-score" key={subject}>
                <h3>100<span>/100</span></h3>
                <p>{subject}</p>
              </div>
            ))}
        </div>

      </section>

    </main>
  );
}

export default Achievements;