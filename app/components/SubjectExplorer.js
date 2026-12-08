"use client";

import { practiceQuestions } from "../quiz-data";
import SubjectDiagram from "./SubjectDiagram";

export default function SubjectExplorer({ onStart }) {
  return (
    <>
    <section className="features" aria-label="Why Quiznaire">
      <div className="shell featureGrid">
        {[
          ["01", "Understanding over guesswork", "Every answer comes with a clear explanation, so you learn why, not just what."],
          ["02", "Four subjects, one round", "Physics, biology, history and general knowledge in a single quick session."],
          ["03", "Free and untimed", "No account, no entry fee, no pressure. Play at your own pace."],
        ].map(([n, t, d]) => (
          <div className="feature" key={n}>
            <span>{n}</span>
            <h3>{t}</h3>
            <p>{d}</p>
          </div>
        ))}
      </div>
    </section>
    <section className="subjects" id="subjects">
      <div className="shell">
        <div className="sectionIntro">
          <div>
            <div className="sectionTag">Subjects</div>
            <h2>
              Find your <span>field of play.</span>
            </h2>
          </div>
          <p>
            Start with something familiar, or try a subject you haven’t thought
            about in a while. Every round covers all four.
          </p>
        </div>
        <div className="subjectGrid">
          {practiceQuestions.map((item) => (
            <button
              className={`subjectCard tone${item.number}`}
              key={item.subject}
              onClick={() => onStart(item.subject)}
              aria-label={`Start a practice round with ${item.subject}`}
            >
              <span className="cardNumber">{item.number}</span>
              <SubjectDiagram subject={item.subject} />
              <span className="cardText">
                <span className="cardTopic">{item.topic}</span>
                <span className="cardTitle">{item.subject}</span>
                <span className="cardTeaser">{item.teaser}</span>
              </span>
              <span className="cardGo">
                Start with {item.subject} <span aria-hidden="true">→</span>
              </span>
            </button>
          ))}
        </div>
      </div>
    </section>
    </>
  );
}
