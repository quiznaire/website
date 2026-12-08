import Image from "next/image";
import QuizDemo from "../QuizDemo";

export default function Hero({ subject, round }) {
  return (
    <section className="hero" id="top">
      <div className="heroBg" aria-hidden="true">
        <span className="orb orbA" />
        <span className="orb orbB" />
        <span className="orb orbC" />
        <span className="gridLines" />
        <Image className="heroWatermark" src="/logo.png" width={640} height={640} alt="" />
      </div>
      <div className="shell heroGrid">
        <div className="heroCopy">
          <div className="eyebrow">
            <span className="signalDot" aria-hidden="true" /> Free practice round is live
          </div>
          <h1>
            Empowering talent.
            <br />
            <span>Rewarding knowledge.</span>
          </h1>
          <p className="heroLead">
            Quiznaire is a subject-based quiz platform. Test your understanding
            of physics, biology, history and general knowledge — four questions,
            every answer explained.
          </p>
          <div className="actions">
            <a className="btn btnPrimary" href="#try-quiz">
              Start a free round <span aria-hidden="true">→</span>
            </a>
            <a className="btn btnGhost" href="#subjects">
              Explore subjects
            </a>
          </div>
          <dl className="heroStats">
            <div>
              <dt>Questions</dt>
              <dd>04</dd>
            </div>
            <div>
              <dt>Subjects</dt>
              <dd>04</dd>
            </div>
            <div>
              <dt>Account</dt>
              <dd>None</dd>
            </div>
          </dl>
        </div>
        <div className="heroExperience">
          <div className="floatChip chipOne" aria-hidden="true">
            <b>?</b> Every answer explained
          </div>
          <QuizDemo
            key={`${subject}-${round}`}
            initialSubject={subject}
            focusOnMount={round > 0}
          />
          <div className="floatChip chipTwo" aria-hidden="true">
            Practice only · No entry fee or prizes
          </div>
        </div>
      </div>
      <div className="ticker" aria-hidden="true">
        <div className="tickerTrack">
          {[0, 1].map((n) => (
            <div key={n}>
              <span>Physics</span><i>✦</i>
              <span>Biology</span><i>✦</i>
              <span>History</span><i>✦</i>
              <span>General Knowledge</span><i>✦</i>
              <span>Understanding over guesswork</span><i>✦</i>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
