import Image from "next/image";

const rowA = ["Physics","Constitutional Law","Data Structures","Ancient History","Cinema","Organic Chemistry","Economics","Cricket","Astronomy","Philosophy","Machine Learning","Music Theory","Indian Polity","Genetics"];
const rowB = ["UPSC","Calculus","Marketing","Spanish","Anatomy","Chess","Architecture","Current Affairs","Geography","Robotics","Poetry","Accounting","JEE","Mythology"];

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
            <span className="signalDot" aria-hidden="true" /> The Quiznaire app · Where knowledge gets rewarded
          </div>
          <h1>
            Prove what
            <br />
            <span>you know.</span>
          </h1>
          <p className="heroLead">
            The Quiznaire app — on iPhone, Android and desktop — is a competitive knowledge platform for every subject —
            from science and technology to law, languages and sport. Compete
            fairly, understand every answer, and build a profile of what you
            really know.
          </p>
          <div className="actions">
            <a className="btn btnPrimary" href="#get-app">
              Get the app <span aria-hidden="true">→</span>
            </a>
            <a className="btn btnGhost" href="#all-subjects">
              Explore subjects
            </a>
          </div>
          <dl className="heroStats">
            <div>
              <dt>Subjects</dt>
              <dd>Every one</dd>
            </div>
            <div>
              <dt>Every answer</dt>
              <dd>Explained</dd>
            </div>
            <div>
              <dt>Play on</dt>
              <dd>Any device</dd>
            </div>
          </dl>
        </div>
        <div className="heroExperience">
          <div className="floatChip chipOne" aria-hidden="true">
            <b>?</b> Every answer explained
          </div>
          <div className="phone">
            <span className="phoneNotch" aria-hidden="true" />
            <div className="phoneScreen appScreen" role="img" aria-label="Quiznaire app showing a question with an explained answer">
              <div className="appBar">
                <span><i className="liveDot" /> Daily challenge</span>
                <b>Question 3 / 10</b>
              </div>
              <div className="appProgress"><i /></div>
              <small className="appSubject">Physics · Motion &amp; energy</small>
              <h3 className="appQuestion">Which quantity stays constant in uniform circular motion?</h3>
              <div className="appAnswers">
                <div><i>A</i><span>Speed</span><b className="tick">✓</b></div>
                <div><i>B</i><span>Velocity</span></div>
                <div><i>C</i><span>Direction</span></div>
              </div>
              <div className="appExplain">
                <strong>Correct.</strong>
                <span>Speed stays constant. Velocity changes because direction keeps changing.</span>
              </div>
              <div className="appNext">Next question →</div>
            </div>
          </div>
          <div className="floatChip chipTwo" aria-hidden="true">
            <b>★</b> Weekly league
          </div>
        </div>
      </div>
      <div className="ticker" aria-hidden="true">
        {[rowA, rowB].map((row, r) => (
          <div className={`tickerTrack ${r ? "reverse" : ""}`} key={r}>
            {[0, 1].map((n) => (
              <div key={n}>
                {row.map((t) => (
                  <span key={t}>{t}<i>✦</i></span>
                ))}
              </div>
            ))}
          </div>
        ))}
      </div>
      </section>
  );
}
