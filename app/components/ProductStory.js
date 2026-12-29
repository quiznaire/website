import Link from "next/link";
import CertificateSample from "./CertificateSample";

const benefits = [
  ["Compete for free", "Daily practice, weekly leagues and public challenges cost nothing to join. Free access is always enough to play the full loop.", "★"],
  ["Learn from every answer", "Every question comes with a clear explanation and topic-level feedback, so each round teaches you something.", "✦"],
  ["Build a Knowledge Profile", "Repeated performance becomes a record of what you actually know — ratings, confidence and history that go beyond a CV claim.", "◎"],
  ["Win sponsor-funded rewards", "Brands fund challenges and prizes, so you can be rewarded for knowledge without paying an entry fee.", "❖"],
  ["Unlock free courses", "Partner institutes offer courses free of charge to bright students. Perform well and the doors open.", "➶"],
  ["Get discovered — on your terms", "Employers can find strong performers, but only the details you choose to share, and you can change your mind any time.", "☉"],
];

const awards = [
  ["🏆", "Laureate", "98–100%", "Exceptional distinction", "Certificate of Exceptional Excellence"],
  ["🌟", "Scholar", "95–97.99%", "Outstanding excellence", "Certificate of Academic Distinction"],
  ["💎", "Proficient", "90–94.99%", "High proficiency", "Certificate of Subject Mastery"],
  ["🚀", "Achiever", "85–89.99%", "Notable achievement", "Certificate of Outstanding Achievement"],
];

const flow = [
  ["Compete", "Play daily challenges and leagues in any subject, free."],
  ["Earn standing", "Your results build a transparent, explained Knowledge Profile."],
  ["Unlock", "Strong performance can unlock free courses and sponsor-funded rewards."],
  ["Get discovered", "Opt in and let employers and institutes find your talent."],
];

const bizReasons = [
  {
    tag: "Advertise",
    title: "Put your brand in front of an audience that’s paying attention.",
    text: "Sponsor a challenge and meet motivated learners while they’re engaged — not scrolling past a banner.",
    points: [
      "Branded challenges and leagues around the subjects your audience cares about",
      "A defined, relevant audience instead of anonymous impressions",
      "Transparent engagement reporting: reach, registrations, starts and completions",
      "Reward coordination handled for you",
    ],
  },
  {
    tag: "Recruit",
    title: "Find talent by what people can actually do.",
    text: "Run a skill challenge and meet candidates who’ve demonstrated real subject knowledge, with their consent.",
    points: [
      "Structured challenges built around the skills you’re hiring for",
      "Integrity levels clearly labelled, so you know how a result was earned",
      "A consent-based shortlist: candidates choose to be seen",
      "Results with context and limits, not just a leaderboard export",
    ],
  },
];

const instPoints = [
  ["Free courses for bright students", "Offer your courses at no cost to students who’ve proved their ability in a relevant subject."],
  ["Find high-potential applicants", "Reach prospective students by demonstrated performance, not just by marks."],
  ["Run branded academic competitions", "Host inter-college and department leagues under your own name, with results and event reports."],
  ["Build your reputation", "Be known as the institute that backs talent, in front of an engaged community."],
];

const coachPoints = [
  ["Reach meritorious students", "Meet students who’ve shown real subject ability, not just claimed it. Only those who choose to be seen appear.", "★"],
  ["Teach to their strengths and gaps", "When students share their results, topic-level feedback shows where to push further and where to revise.", "✦"],
  ["Build stronger batches", "Motivated, able learners raise the pace of a class, so your teachers can go deeper.", "➶"],
  ["Offer merit scholarships", "Award free or discounted seats to top performers, on criteria you publish.", "❖"],
  ["Run your own talent contests", "Host subject leagues and scholarship challenges under your organisation’s name.", "◎"],
  ["Grow on real results", "Better-matched students mean better outcomes, and a reputation that helps your next admissions.", "☉"],
];

const tiers = [
  ["Tier 0", "Practice", "Ordinary account and quiz controls.", "A practice result. Not a credential."],
  ["Tier 1", "Ranked", "Randomised questions, question pools, session checks and abuse review.", "Ranked performance under stated remote conditions."],
  ["Tier 2", "Identity-checked", "Identity assurance suited to age and use case, with stronger session controls.", "An identity-associated assessment result."],
  ["Tier 3", "Proctored", "Defined proctoring, audit trail, incident handling and human review.", "A verified result under the stated assessment protocol."],
];

const principles = [
  ["Free to compete", "Free access is enough to experience the core competition loop and join major public challenges."],
  ["Rank can’t be bought", "Paid features add utility, never a better score, privileged ranking or recruiter visibility."],
  ["Honest labels", "Casual, ranked, identity-checked and proctored results are always labelled as what they are."],
  ["Explained, not mysterious", "Ratings come with their context, confidence and limits, in plain language."],
  ["People decide, not scores", "A quiz rating never makes an automated hiring decision on its own."],
  ["Your data, your consent", "Recruiter visibility is opt-in, granular and revocable. We never sell personal data."],
];

const faqs = [
  ["What does it cost to play?", "Nothing to compete. Daily practice, leagues and public challenges are free to join. Optional paid features, if offered, never buy a better score, ranking or recruiter visibility."],
  ["Which subjects does Quiznaire cover?", "Everything from sciences, mathematics and technology to law, business, languages, arts, sport and competitive exams — and we keep going. Spin the globe above to explore."],
  ["Where do I play Quiznaire?", "Quiznaire is an app for every platform — iPhone and iPad, Android phones and tablets, and Windows, Mac and Linux desktops — built mobile-first for fast, low-bandwidth play. It’s preparing for launch, and we’ll share download details here."],
  ["How are rewards funded?", "By sponsors. Businesses and institutes fund challenges, prizes and free courses in return for reaching an engaged audience and discovering talent. Always read a challenge’s rules, eligibility and reward details before joining."],
  ["Are the free courses really free?", "Yes. Partner institutes offer courses at no cost to students who perform well in a relevant subject. Each offer lists its eligibility and requirements clearly."],
  ["Will I get a certificate?", "Yes, for strong scores in eligible contests: Achiever from 85%, Proficient from 90%, Scholar from 95% and Laureate from 98%. Practice rounds don’t earn certificates."],
  ["How can someone check a certificate is genuine?", "They scan its QR code, which opens the record on our website or app. A genuine certificate shows the player, contest, score, badge and fair-play level, so the result is never presented as more than it is."],
  ["Will employers see my results?", "Only if you choose. Recruiter visibility is opt-in, granular and revocable, and your private account and identity data stay separate from your public profile."],
  ["Can a result get me a job or a place?", "A strong profile can help you get noticed, but it is not a guarantee, and a quiz rating never makes a hiring decision on its own. People decide, and they see your result with its context."],
  ["How can my business or institute get involved?", "Get in touch through Powerpage Education to talk about a sponsored challenge, a talent search or a free-course partnership. We start with a defined pilot so you can see the results."],
  ["Who runs Quiznaire?", "Quiznaire is a brand of Powerpage Education Private Limited. Our Terms & Conditions and Privacy Policy explain the platform and your rights."],
];

export function HowItWorks() {
  return (
    <section className="loopSection" id="how">
      <div className="shell">
        <div className="sectionIntro">
          <div>
            <div className="sectionTag">How it works</div>
            <h2>
              From the first answer <span>to real opportunity.</span>
            </h2>
          </div>
          <p>
            Sponsors and institutes fund the rewards. You bring the
            knowledge. Everyone gets something worth having.
          </p>
        </div>
        <ol className="loopGrid four">
          {flow.map(([title, text], i) => (
            <li key={title}>
              <span className="loopNum">{String(i + 1).padStart(2, "0")}</span>
              <h3>{title}</h3>
              <p>{text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

function Certificates() {
  return (
    <div className="certs" id="certificates">
      <div className="certIntro">
        <div>
          <h3>Certificates anyone can <span>verify.</span></h3>
          <p>
            Perform well in an eligible contest and we’ll give you a certificate
            with its own QR code. Scanning it opens the record on our website or
            app, showing that the certificate is genuine.
          </p>
          <ul className="certChecks">
            <li>The player’s profile and the personal details they agree to show</li>
            <li>The contest, subject, date and fair-play level</li>
            <li>The score, result and badge awarded</li>
          </ul>
          <p className="certNote">
            Contact details and ID numbers are never shown. For players under
            18, a parent or guardian decides what appears.
          </p>
        </div>
      </div>
      <h4 className="awardHeading">Certificate badges by score</h4>
      <ul className="awardGrid">
        {awards.map(([icon, name, score, prestige, title]) => (
          <li key={name}>
            <span className="awardIcon" aria-hidden="true">{icon}</span>
            <h5>{name}</h5>
            <strong>{score}</strong>
            <p className="awardPrestige">{prestige}</p>
            <p>{title}</p>
            <CertificateSample name={name} />
          </li>
        ))}
      </ul>
      <p className="awardNote">Scores below 85% earn no distinction badge.</p>
    </div>
  );
}

export function Benefits() {
  return (
    <section className="benefits" id="benefits">
      <div className="shell">
        <div className="sectionIntro">
          <div>
            <div className="sectionTag">For learners</div>
            <h2>
              Compete free. <span>Get rewarded for what you know.</span>
            </h2>
          </div>
          <p>
            Quiznaire turns knowing things into real opportunities — and it
            costs you nothing to start.
          </p>
        </div>
        <div className="benefitGrid">
          {benefits.map(([title, text, icon]) => (
            <article key={title}>
              <span className="benefitIcon" aria-hidden="true">{icon}</span>
              <h3>{title}</h3>
              <p>{text}</p>
            </article>
          ))}
        </div>
        <Certificates />
      </div>
    </section>
  );
}

export function KnowledgeProfile() {
  return (
    <section className="profileSection" id="profile">
      <div className="shell profileLayout">
        <div className="profileCopy">
          <div className="sectionTag darkTag">Knowledge Profile</div>
          <h2>
            A record of <span>what you know.</span>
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
  );
}

export function FairPlay() {
  return (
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
  );
}

export function Principles() {
  return (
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
  );
}

export function Businesses() {
  return (
    <section className="biz" id="businesses">
      <div className="shell">
        <div className="sectionIntro">
          <div>
            <div className="sectionTag darkTag">Partners · Businesses</div>
            <h2>
              Sponsor knowledge. <span>Win attention and talent.</span>
            </h2>
          </div>
          <p>
            Businesses sponsor Quiznaire for two reasons — to be seen by an
            engaged audience, and to find and recruit the people who can do
            the work.
          </p>
        </div>
        <div className="bizGrid">
          {bizReasons.map((r) => (
            <article key={r.tag}>
              <span className="bizTag">{r.tag}</span>
              <h3>{r.title}</h3>
              <p>{r.text}</p>
              <ul className="tickList">
                {r.points.map((p) => (
                  <li key={p}>{p}</li>
                ))}
              </ul>
            </article>
          ))}
        </div>
        <div className="bizCta">
          <div>
            <strong>Start with a pilot.</strong>
            <span>A fixed-scope sponsored challenge or talent search, with a clear report at the end.</span>
          </div>
          <a className="btn btnPrimary" href="https://powerpageedu.com">
            Become a sponsor <span aria-hidden="true">→</span>
          </a>
        </div>
      </div>
    </section>
  );
}

export function Institutes() {
  return (
    <section className="inst" id="institutes">
      <div className="shell instLayout">
        <div>
          <div className="sectionTag">Partners · Institutes</div>
          <h2>
            Open your classrooms <span>to bright students.</span>
          </h2>
          <p className="instLead">
            Educational institutes provide their courses free to students
            who’ve proved their ability on Quiznaire — so talent gets
            access, and institutes meet it first.
          </p>
          <div className="instList">
            {instPoints.map(([t, d]) => (
              <div key={t}>
                <h3>{t}</h3>
                <p>{d}</p>
              </div>
            ))}
          </div>
          <a className="btn btnPrimary" href="https://powerpageedu.com">
            Partner with us <span aria-hidden="true">→</span>
          </a>
        </div>
        <div className="unlockCard" aria-hidden="true">
          <small>Course unlocked</small>
          <strong>Free course access</strong>
          <p>Awarded for top performance in a relevant subject league.</p>
          <div className="unlockRow"><span>Partner institute</span><b>Course offer</b></div>
          <div className="unlockRow"><span>Your result</span><b>Top performer</b></div>
          <div className="unlockRow"><span>Cost to you</span><b className="free">Free</b></div>
          <div className="unlockBtn">Claim your place →</div>
        </div>
      </div>
    </section>
  );
}

export function Coaching() {
  return (
    <section className="coach" id="coaching">
      <div className="shell">
        <div className="sectionIntro">
          <div>
            <div className="sectionTag">Partners · Schools &amp; coaching centres</div>
            <h2>
              Teach brighter students. <span>Grow with their success.</span>
            </h2>
          </div>
          <p>
            Education organisations and coaching centres can find
            meritorious students on Quiznaire, teach them better, and benefit
            as those students succeed.
          </p>
        </div>
        <div className="benefitGrid">
          {coachPoints.map(([title, text, icon]) => (
            <article key={title}>
              <span className="benefitIcon" aria-hidden="true">{icon}</span>
              <h3>{title}</h3>
              <p>{text}</p>
            </article>
          ))}
        </div>
        <div className="bizCta">
          <div>
            <strong>Bring your classroom to Quiznaire.</strong>
            <span>Start with one subject league or scholarship challenge.</span>
          </div>
          <a className="btn btnPrimary" href="https://powerpageedu.com">
            Register your centre <span aria-hidden="true">→</span>
          </a>
        </div>
      </div>
    </section>
  );
}

export function Faq() {
  return (
    <section className="faq" id="questions">
      <div className="shell faqLayout">
        <div className="faqIntro">
          <div className="sectionTag">Questions</div>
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
  );
}

export function GetApp() {
  return (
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
        </div>
      </div>
    </section>
  );
}
