import Image from "next/image";

const rowA = ["Physics","Constitutional Law","Data Structures","Ancient History","Cinema","Organic Chemistry","Economics","Cricket","Astronomy","Philosophy","Machine Learning","Music Theory","Indian Polity","Genetics"];
const rowB = ["UPSC","Calculus","Marketing","Spanish","Anatomy","Chess","Architecture","Current Affairs","Geography","Robotics","Poetry","Accounting","JEE","Mythology"];

export default function Hero() {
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
            <span className="signalDot" aria-hidden="true" /> The Quiznaire app · Empowering Talent, Rewarding Knowledge
          </div>
          <h1>
            Prove what
            <br />
            <span>you know.</span>
          </h1>
          <p className="heroLead">
            Quiznaire is a competitive knowledge platform for every subject.
            Compete free, win sponsor-funded rewards, unlock free courses from
            partner institutes, and be discovered by employers for what you
            really know.
          </p>
          <div className="actions">
            <a className="btn btnPrimary" href="#get-app">
              Get the app <span aria-hidden="true">→</span>
            </a>
            <a className="btn btnGhost" href="#benefits">
              See the benefits
            </a>
          </div>
          <dl className="heroStats">
            <div>
              <dt>To compete</dt>
              <dd>Free</dd>
            </div>
            <div>
              <dt>Rewards</dt>
              <dd>Sponsored</dd>
            </div>
            <div>
              <dt>Talent</dt>
              <dd>Discovered</dd>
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
              <div className="appMeta">
                <small className="appSubject">Physics · Motion &amp; energy</small>
                <span className="appStreak">🔥 5-day streak</span>
                <span className="appTimer">⏱ 0:24</span>
              </div>
              <h3 className="appQuestion">Which quantity stays constant in uniform circular motion?</h3>
              <div className="appAnswers">
                <div><i>A</i><span>Speed</span><b className="tick">✓</b></div>
                <div><i>B</i><span>Velocity</span></div>
                <div><i>C</i><span>Direction</span></div>
                <div><i>D</i><span>Acceleration</span></div>
              </div>
              <div className="appExplain">
                <strong>Correct.</strong>
                <span>Speed stays constant. Velocity changes because direction keeps changing.</span>
              </div>
              <div className="appLife"><span>50:50 <b>1</b></span><span>Skip <b>2</b></span><span>+20 pts</span></div>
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
