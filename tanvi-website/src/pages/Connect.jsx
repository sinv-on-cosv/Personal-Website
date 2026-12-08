import {
  GraduationCap,
  Briefcase,
  Handshake,
  MessagesSquare,
  UserRound,
  Mail,
  ArrowUpRight
} from 'lucide-react';

const topics = [
  {
    title: 'School & JEE',
    description:
      'Academic preparation, study strategies and navigating the road to IIT.',
    icon: GraduationCap
  },
  {
    title: 'Internships & Interviews',
    description:
      'Preparation strategies, opportunities and lessons from my own experiences.',
    icon: Briefcase
  },
  {
    title: 'Professional Opportunities',
    description:
      'Collaborations, technology and interesting ideas to build together.',
    icon: Handshake
  },
  {
    title: 'General Conversations',
    description:
      'Growth, aspirations, student life and exchanging perspectives.',
    icon: MessagesSquare
  }
];

const linkedinUrl = 'https://www.linkedin.com/in/tanvi-sree-jaishankar-599749296/';
const emailAddress = 'tanvisreej@gmail.com';

function Connect() {
  return (
    <main className="connect-page">

      {/* INTRODUCTION */}

      <section className="page-intro">

        <p className="identity">
          LET'S CONNECT
        </p>

        <h1>
          Good things begin with a conversation.
        </h1>

        <p>
          Whether you're navigating your academic
          journey, exploring career opportunities
          or interested in building something
          meaningful together, I'd love to hear
          from you.
        </p>

      </section>


      {/* CONVERSATION TOPICS */}

      <section className="conversation-section">

        <h2>What can we talk about?</h2>

        <div className="conversation-grid">

          {topics.map((topic, index) => {

            const Icon = topic.icon;

            return (
              <article
                className="conversation-card"
                key={topic.title}
              >

                <div className="conversation-card-top">

                  <Icon size={28} strokeWidth={1.7} />

                  <span>
                    {String(index + 1).padStart(2, '0')}
                  </span>

                </div>

                <h3>{topic.title}</h3>

                <p>{topic.description}</p>

              </article>
            );
          })}

        </div>

      </section>


      {/* CONTACT OPTIONS */}

      <section className="contact-banner">

        <h2>Let's start a conversation.</h2>

        <p>
          Feel free to drop me a message with a
          little introduction and what you'd
          like to discuss.
        </p>

        <div className="contact-buttons">

          <a
            href={linkedinUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="contact-linkedin"
          >
            <UserRound size={19} />
            Connect on LinkedIn
            <ArrowUpRight size={16} />
          </a>

          <a
            href={`mailto:${emailAddress}`}
            className="contact-email"
          >
            <Mail size={19} />
            Send me an email
            <ArrowUpRight size={16} />
          </a>

        </div>

        <p className="availability-note">
          I'll get back to you depending on
          my availability.
        </p>

      </section>

    </main>
  );
}

export default Connect;