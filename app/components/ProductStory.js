import Link from "next/link";

const loop = [
  ["Discover", "See a relevant daily challenge, league or invitation waiting for you."],
  ["Compete", "Take a well-designed quiz with clear rules and fair timing."],
  ["Understand", "Get correct answers, explanations and topic-level feedback."],
  ["Progress", "Watch your rating, confidence and profile update — with a plain-language explanation."],
  ["Return", "Get a relevant next challenge, league update or a friend’s invitation."],
  ["Share", "Share a result or achievement without exposing private data."],
];

const tiers = [
  ["Tier 0", "Practice", "Ordinary account and quiz controls.", "A practice result. Not a credential."],
  ["Tier 1", "Ranked", "Randomised questions, question pools, session checks and abuse review.", "Ranked performance under stated remote conditions."],
  ["Tier 2", "Identity-checked", "Identity assurance suited to age and use case, with stronger session controls.", "An identity-associated assessment result."],
  ["Tier 3", "Proctored", "Defined proctoring, audit trail, incident handling and human review.", "A verified result under the stated assessment protocol."],
];

const audiences = [
  ["Learners", "Compete, improve and show your subject strengths.", "Free challenges, fair leagues, progress and shareable achievements."],
  ["Campus communities", "Run inter-college or department competitions.", "Competition operations, leaderboards and event reports."],
  ["Education & youth brands", "Reach a relevant audience through participation.", "Sponsored challenges with transparent engagement reporting."],
  ["Employers", "Assess a defined skill set and engage candidates.", "Structured challenges and a consent-based shortlist workflow."],
  ["Institutions", "Engage and recognise students through performance.", "Branded academic competitions and scholarship challenge support."],
];

const path = [
  ["Now", "Compete", "A competitive quiz experience people come back to. The app launches with free challenges and daily practice."],
  ["Next", "Build reputation", "Knowledge Profiles with calibrated ratings, confidence and competition history."],
  ["Then", "Sponsored challenges", "Brands and institutions run branded challenges with measurable outcomes."],
  ["Later", "Opportunity", "Verified assessments and opt-in discovery, only with your permission."],
];

const principles = [
  ["Free to compete", "Free access is enough to experience the core competition loop and join major public challenges."],
  ["Rank can’t be bought", "Paid features add utility, never a better score, privileged ranking or recruiter visibility."],
  ["Explained, not mysterious", "Ratings come with their context, confidence and limits, in plain language."],
  ["Your data, your consent", "Recruiter visibility is opt-in, granular and revocable. We never sell personal data."],
  ["People decide, not scores", "A quiz rating never makes an automated hiring decision on its own."],
  ["Honest labels", "Casual, ranked, identity-checked and proctored results are always labelled as what they are."],
];

const faqs = [
  ["Which subjects does Quiznaire cover?", "Everything from sciences, mathematics and technology to law, business, languages, arts, sport and competitive exams — and we keep going. Browse the subject explorer above to see the breadth."],
  ["Do I need an account for the quick round?", "No. The round on this page needs no sign-up, and every answer comes with an explanation. The app is where leagues, ranked challenges and your Knowledge Profile live."],
  ["Where do I play Quiznaire?", "Quiznaire is an app for every platform — iPhone and iPad, Android phones and tablets, and Windows, Mac and Linux desktops — built mobile-first for fast, low-bandwidth play. It’s preparing for launch, and we’ll share download details here. The quick round on this page gives you a taste of how it plays."],
  ["Is a Quiznaire result a certificate?", "No. A practice result is not a credential. Ranked, identity-checked and proctored results are labelled separately, and we only describe a result as verified when the verification method is disclosed."],
  ["Does the practice quiz have prizes?", "No. This round has no entry fee or prizes. For competitive quizzes, review the specific rules, eligibility, entry details and prize structure before joining."],
  ["Will employers see my results?", "Only if you choose. Recruiter visibility is opt-in, granular and revocable, and your private account and identity data stay separate from your public profile."],
  ["Can my organisation run a challenge?", "That’s what Quiznaire is growing towards: campus competitions, sponsored challenges and consent-based assessments. Get in touch through Powerpage Education to talk about a pilot."],
  ["Who runs Quiznaire?", "Quiznaire is a brand of Powerpage Education Private Limited. Our Terms & Conditions and Privacy Policy explain the platform and your rights."],
];

export default function ProductStory() {
  return (
    <>
      <section className="loopSection" id="how">
        <div className="shell">
          <div className="sectionIntro">
            <div>
              <div className="sectionTag">How it works</div>
              <h2>
                Compete. Understand. <span>Build your record.</span>
              </h2>
            </div>
            <p>
              Every round follows the same simple loop, and every loop adds to
              a record of what you actually know.
            </p>
          </div>
          <ol className="loopGrid">
            {loop.map(([title, text], i) => (
              <li key={title}>
                <span className="loopNum">{String(i + 1).padStart(2, "0")}</span>
                <h3>{title}</h3>
                <p>{text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="profileSection" id="profile">
        <div className="shell profileLayout">
          <div className="profileCopy">
            <div className="sectionTag darkTag">Knowledge Profile</div>
            <h2>
              Prove what <span>you know.</span>
            </h2>
            <p>
              Repeated performance builds a profile of ratings, confidence,
              competition history and achievements — a record of demonstrated
              subject knowledge that goes beyond self-reported claims.
            </p>
            <ul className="tickList">
              <li>A separate rating for each subject — never one “intelligence score”.</li>
              <li>Confidence shown alongside every rating, so precision is never overstated.</li>
              <li>Rankings always show the cohort, period and number of participants.</li>
              <li>Rating explanations, change history and a path to appeal.</li>
            </ul>
          </div>
          <div className="profileCard" aria-label="Illustrative Knowledge Profile">
            <div className="profileTop">
              <span className="avatar" aria-hidden="true">YN</span>
              <div>
                <strong>Your name</strong>
                <small>Knowledge Profile</small>
              </div>
              <span className="sampleBadge">Sample profile</span>
            </div>
            {[
              ["Subject rating", "Constitutional Law", 72, "Medium confidence", "Ranked"],
              ["Subject rating", "Data Structures", 48, "Building evidence", "Practice"],
              ["Specialization", "Organic Chemistry", 86, "High confidence", "Ranked"],
            ].map(([kind, name, level, conf, label]) => (
              <div className="ratingRow" key={name}>
                <div className="ratingHead">
                  <div>
                    <small>{kind}</small>
                    <strong>{name}</strong>
                  </div>
                  <span className="tierTag">{label}</span>
                </div>
                <div className="meter" aria-hidden="true">
                  <i style={{ width: `${level}%` }} />
                </div>
                <small className="confidence">{conf}</small>
              </div>
            ))}
            <div className="cohortLine">
              <span>Top X% among N eligible participants</span>
              <small>in [league] · [period]</small>
            </div>
          </div>
        </div>
      </section>

      <section className="fair" id="fair-play">
        <div className="shell">
          <div className="sectionIntro">
            <div>
              <div className="sectionTag">Fair play</div>
              <h2>
                A badge never means <span>more than it should.</span>
              </h2>
            </div>
            <p>
              We separate casual play, ranked competition and verified
              assessment — each with visible labels, distinct rules and a clear
              statement of what a result can claim.
            </p>
          </div>
          <div className="tierGrid">
            {tiers.map(([tier, name, controls, claim], i) => (
              <article className={`tier tier${i}`} key={tier}>
                <span className="tierNo">{tier}</span>
                <h3>{name}</h3>
                <p>{controls}</p>
                <div>
                  <small>What it can claim</small>
                  <strong>{claim}</strong>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="audiences" id="partners">
        <div className="shell">
          <div className="sectionIntro">
            <div>
              <div className="sectionTag">Who it’s for</div>
              <h2>
                One platform, <span>five ways in.</span>
              </h2>
            </div>
            <p>
              Quiznaire starts with people who want to compete and grow, then
              opens up to the organisations that want to engage them.
            </p>
          </div>
          <div className="audienceGrid">
            {audiences.map(([name, job, value]) => (
              <article key={name}>
                <h3>{name}</h3>
                <p className="audienceJob">{job}</p>
                <p>{value}</p>
              </article>
            ))}
            <a className="audienceCta" href="https://powerpageedu.com">
              <strong>Run a challenge with us</strong>
              <span>Talk to Powerpage Education about a pilot <b aria-hidden="true">→</b></span>
            </a>
          </div>
        </div>
      </section>

      <section className="roadmap" id="roadmap">
        <div className="shell">
          <div className="sectionIntro">
            <div>
              <div className="sectionTag darkTag">The path</div>
              <h2>
                Earn trust first. <span>Then expand.</span>
              </h2>
            </div>
            <p>
              We grow in sequence, and only move on once each step has proved
              itself. Sponsorship and opportunity come after the competition
              and the rating are trusted.
            </p>
          </div>
          <ol className="pathGrid">
            {path.map(([when, title, text]) => (
              <li key={title}>
                <span className="pathWhen">{when}</span>
                <h3>{title}</h3>
                <p>{text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="principles" id="trust">
        <div className="shell">
          <div className="sectionIntro">
            <div>
              <div className="sectionTag">Our principles</div>
              <h2>
                Trust is not <span>a later feature.</span>
              </h2>
            </div>
            <p>Rankings, rewards and opportunities only matter if people can trust them.</p>
          </div>
          <div className="principleGrid">
            {principles.map(([title, text]) => (
              <div key={title}>
                <h3>{title}</h3>
                <p>{text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="about" id="about">
        <div className="shell aboutLayout">
          <div className="aboutHeading">
            <div className="sectionTag">The platform</div>
            <h2>
              Where knowledge <span>gets rewarded.</span>
            </h2>
            <p>
              Quiznaire is a competitive knowledge platform by Powerpage
              Education Private Limited. We’re building a trusted layer that
              connects demonstrated knowledge with learning, recognition and
              opportunity.
            </p>
            <a className="textLink" href="https://powerpageedu.com">
              About Powerpage Education ↗
            </a>
          </div>
          <div className="launchStatus single">
            <div>
              <span className="statusIndicator" aria-hidden="true" />
              <div>
                <strong>Website quick round</strong>
                <span>Available now · A taste of the app</span>
              </div>
            </div>
            <div>
              <span className="statusIndicator pending" aria-hidden="true" />
              <div>
                <strong>Quiznaire app</strong>
                <span>Preparing for launch · iOS, Android & desktop</span>
              </div>
            </div>
            <div>
              <span className="statusIndicator pending" aria-hidden="true" />
              <div>
                <strong>Ranked leagues & Knowledge Profiles</strong>
                <span>In development</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="faq" id="questions">
        <div className="shell faqLayout">
          <div className="faqIntro">
            <div className="sectionTag">Before you play</div>
            <h2>
              Useful <span>answers.</span>
            </h2>
            <p>No surprises. Here’s what to expect.</p>
          </div>
          <div className="faqList">
            {faqs.map(([question, answer]) => (
              <details key={question}>
                <summary>
                  {question}
                  <span aria-hidden="true">+</span>
                </summary>
                <p>{answer}</p>
              </details>
            ))}
            <div className="faqLegal">
              <Link href="/terms">Terms &amp; Conditions ↗</Link>
              <Link href="/privacy">Privacy Policy ↗</Link>
            </div>
          </div>
        </div>
      </section>

      <section className="getApp" id="get-app">
        <div className="shell getAppLayout">
          <div>
            <div className="sectionTag darkTag">The Quiznaire app</div>
            <h2>
              Every subject, <span>on every screen.</span>
            </h2>
            <p>
              Daily practice, ranked leagues, explained answers and your
              Knowledge Profile — all in one app for iOS, Android and desktop.
              Built mobile-first, fast on any connection and accessible by design.
            </p>
            <ul className="tickList">
              <li>Short daily challenges and weekly leagues</li>
              <li>Explanations and topic feedback after every round</li>
              <li>Notifications only when they matter, and only the ones you choose</li>
            </ul>
            <div className="storeRow">
              {[["iPhone & iPad", "iOS"], ["Android", "Phones & tablets"], ["Windows, Mac & Linux", "Desktop"]].map(([name, sub]) => (
                <span className="storeBadge" key={name}>
                  <small>{sub}</small>
                  <strong>{name}</strong>
                </span>
              ))}
              <a className="btn btnGhost" href="#try-quiz">
                Launching soon · Try a quick round ↑
              </a>
            </div>
          </div>
          <div className="appShots" aria-hidden="true">
            <div className="deskWin">
              <div className="deskBar"><i /><i /><i /><span>Quiznaire</span></div>
              <div className="deskBody">
                <nav className="deskSide">
                  <b>Home</b><b className="on">Leagues</b><b>Subjects</b><b>Profile</b><b>Settings</b>
                </nav>
                <div className="deskMain">
                  <div className="deskHead"><strong>Weekly league</strong><span>Law &amp; Governance</span></div>
                  {[["1", "Aarav", 92], ["2", "Meera", 84], ["3", "Kabir", 77], ["4", "You", 71]].map(([r, n, w]) => (
                    <div className={`deskRow ${n === "You" ? "me" : ""}`} key={r}>
                      <em>{r}</em><u>{n[0]}</u><span>{n}</span><i><b style={{ width: `${w}%` }} /></i>
                    </div>
                  ))}
                </div>
                <div className="deskSideCard">
                  <small>Your rating</small>
                  <strong>Constitutional Law</strong>
                  <i><b style={{ width: "72%" }} /></i>
                  <small>Medium confidence</small>
                </div>
              </div>
            </div>
            <div className="miniPhone one"><b>Daily challenge</b><i /><i /><i /></div>
            <div className="miniPhone three"><b>My profile</b><em /><em /><em /></div>
          </div>
        </div>
      </section>

      <section className="closing">
        <div className="shell">
          <div className="closingCard">
            <div>
              <h2>Prove what you know.</h2>
              <p>Any subject. Any device.</p>
            </div>
            <a className="btn btnPrimary" href="#get-app">
              Get the app <span aria-hidden="true">→</span>
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
