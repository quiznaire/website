const week = [["M", 1], ["T", 1], ["W", 1], ["T", 1], ["F", 1], ["S", 0], ["S", 0]];
const options = [
  ["A", "Jawaharlal Nehru", ""],
  ["B", "B. R. Ambedkar", "ok"],
  ["C", "Vallabhbhai Patel", ""],
  ["D", "Rajendra Prasad", ""],
];
const skills = [
  ["Organic Chemistry", 86, "High", "+4"],
  ["Constitutional Law", 72, "Medium", "+2"],
  ["Data Structures", 48, "Low", "−1"],
  ["World History", 63, "Medium", "+3"],
];
const badges = [["🏅", "7-day streak"], ["⚡", "Speed 10"], ["🎯", "Perfect round"], ["🏆", "League top 3"], ["🔒", "Locked"], ["🔒", "Locked"]];
const activity = [
  ["Daily challenge", "9/10 · +180 pts", "Today"],
  ["Weekly league · Law", "Rank 4 of 120", "Yesterday"],
  ["Chemistry sprint", "8/10 · +150 pts", "Mon"],
];

function Tabs({ active }) {
  return (
    <nav className="scTabs">
      {[["⌂", "Home"], ["★", "Leagues"], ["▦", "Subjects"], ["☺", "Profile"]].map(([i, l]) => (
        <span key={l} className={l === active ? "on" : ""}><b>{i}</b>{l}</span>
      ))}
    </nav>
  );
}

function Status() {
  return <div className="scStatus"><span>9:41</span><i /><span>●●● ▮</span></div>;
}

export default function AppScreens() {
  return (
    <section className="screensSec" id="screens">
      <div className="shell">
        <div className="sectionTag">Inside the app</div>
        <h2>Two screens you&rsquo;ll open <span>every day.</span></h2>
        <p className="screensLead">
          A ten-question daily challenge with instant, explained answers — and a
          Knowledge Profile that shows what you really know. Sample data shown.
        </p>

        <div className="screensGrid" aria-hidden="true">
          {/* ---------------- Daily challenge ---------------- */}
          <div className="scPhone">
            <Status />
            <div className="scBody">
              <div className="scTop">
                <span className="scIcon">‹</span>
                <strong>Daily Challenge</strong>
                <span className="scStreak">🔥 5</span>
              </div>

              <div className="scWeek">
                {week.map(([d, done], i) => (
                  <span key={i} className={done ? "done" : i === 5 ? "today" : ""}>
                    <em>{done ? "✓" : ""}</em>{d}
                  </span>
                ))}
              </div>

              <div className="scSegs">
                {Array.from({ length: 10 }, (_, i) => (
                  <i key={i} className={i < 3 ? "done" : i === 3 ? "cur" : ""} />
                ))}
              </div>

              <div className="scMetaRow">
                <span className="scChip">History</span>
                <span className="scChip warm">Medium</span>
                <span className="scTimer"><svg viewBox="0 0 36 36"><circle cx="18" cy="18" r="15" /><circle className="arc" cx="18" cy="18" r="15" /></svg><b>18</b></span>
              </div>

              <div className="scQCard">
                <small>Question 4 of 10</small>
                <h4>Who chaired the Drafting Committee of the Indian Constituent Assembly?</h4>
              </div>

              <div className="scOpts">
                {options.map(([k, t, st]) => (
                  <div key={k} className={`scOpt ${st}`}>
                    <u>{k}</u><span>{t}</span>{st === "ok" && <em>✓</em>}
                  </div>
                ))}
              </div>

              <div className="scToast"><b>+20 pts</b><span>Correct · 6s answer bonus</span></div>

              <div className="scExp">
                <strong>💡 Why it&rsquo;s B</strong>
                <p>Dr. Ambedkar chaired the seven-member Drafting Committee, set up on 29 Aug 1947.</p>
                <small>Topic: Constitution making · 82% of players got this right</small>
              </div>

              <div className="scLife"><span>50:50 <b>1</b></span><span>Skip <b>2</b></span><span>Report</span></div>
              <div className="scCta">Next question →</div>
            </div>
            <Tabs active="Home" />
          </div>

          {/* ---------------- My profile ---------------- */}
          <div className="scPhone">
            <Status />
            <div className="scBody">
              <div className="scTop">
                <strong>My Profile</strong>
                <span className="scIcon">⚙</span>
              </div>

              <div className="scHero">
                <div className="scRing"><p>YN</p><em>7</em></div>
                <div>
                  <h4>Your Name</h4>
                  <small>@yourname · Joined Mar 2026</small>
                  <div className="scTags"><span>Law</span><span>Chemistry</span><span>CS</span></div>
                </div>
              </div>

              <div className="scXp">
                <div><b>Level 7</b><small>2,480 / 3,000 XP</small></div>
                <i><s style={{ width: "82%" }} /></i>
              </div>

              <div className="scStatGrid">
                <p><b>1,240</b><small>Rating</small></p>
                <p><b>Top 12%</b><small>Cohort</small></p>
                <p><b>86%</b><small>Accuracy</small></p>
                <p><b>148</b><small>Rounds</small></p>
              </div>

              <div className="scCard">
                <div className="scCardHead"><strong>Rating trend</strong><small>Last 8 weeks</small></div>
                <svg viewBox="0 0 200 54" className="scSpark" preserveAspectRatio="none">
                  <defs><linearGradient id="spk" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#1769e0" stopOpacity=".28" /><stop offset="1" stopColor="#1769e0" stopOpacity="0" /></linearGradient></defs>
                  <path d="M0 44 L28 40 L56 42 L84 30 L112 33 L140 20 L170 14 L200 6 L200 54 L0 54Z" fill="url(#spk)" />
                  <path d="M0 44 L28 40 L56 42 L84 30 L112 33 L140 20 L170 14 L200 6" fill="none" stroke="#1769e0" strokeWidth="2.2" strokeLinejoin="round" strokeLinecap="round" />
                  <circle cx="200" cy="6" r="3.4" fill="#1769e0" />
                </svg>
              </div>

              <div className="scCard">
                <div className="scCardHead"><strong>Subject ratings</strong><small>Confidence</small></div>
                {skills.map(([n, v, c, d]) => (
                  <div className="scSkill" key={n}>
                    <div><span>{n}</span><b>{v}</b><em className={d.startsWith("−") ? "dn" : "up"}>{d}</em></div>
                    <i><s style={{ width: `${v}%` }} /></i>
                    <small>{c} confidence</small>
                  </div>
                ))}
              </div>

              <div className="scCard">
                <div className="scCardHead"><strong>Achievements</strong><small>4 of 6</small></div>
                <div className="scBadges">
                  {badges.map(([i, l], k) => (
                    <span key={k} className={l === "Locked" ? "off" : ""}><b>{i}</b><small>{l}</small></span>
                  ))}
                </div>
              </div>

              <div className="scCard">
                <div className="scCardHead"><strong>Recent activity</strong><small>See all</small></div>
                {activity.map(([t, d, w]) => (
                  <div className="scAct" key={t}><div><b>{t}</b><small>{d}</small></div><em>{w}</em></div>
                ))}
              </div>

              <div className="scCard">
                <div className="scCardHead"><strong>Privacy</strong><small>You&rsquo;re in control</small></div>
                <div className="scToggle"><span>Public profile</span><i className="on"><s /></i></div>
                <div className="scToggle"><span>Visible to recruiters</span><i><s /></i></div>
              </div>

              <div className="scCta">Share my profile</div>
            </div>
            <Tabs active="Profile" />
          </div>
        </div>
      </div>
    </section>
  );
}
