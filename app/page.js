import Link from "next/link";
import Brand from "./Brand";
import SiteHeader from "./SiteHeader";
import Hero from "./components/Hero";
import SubjectUniverse from "./components/SubjectUniverse";
import AppScreens from "./components/AppScreens";
import {
  HowItWorks,
  Benefits,
  KnowledgeProfile,
  FairPlay,
  Principles,
  Businesses,
  Institutes,
  Coaching,
  Faq,
  GetApp,
} from "./components/ProductStory";

export default function Home() {
  return (
    <>
      <SiteHeader />
      <main className="homePage" id="main-content" tabIndex={-1}>
        <Hero />
        {/* What it is */}
        <HowItWorks />
        <SubjectUniverse />
        {/* For learners */}
        <Benefits />
        <AppScreens />
        <KnowledgeProfile />
        {/* Why trust it */}
        <FairPlay />
        <Principles />
        {/* For partners */}
        <Businesses />
        <Institutes />
        <Coaching />
        {/* Answers and next step */}
        <Faq />
        <GetApp />
      </main>
      <footer className="footer">
        <div className="shell">
          <div className="footerTop">
            <Brand href="#top" />
            <p>Empowering Talent, Rewarding Knowledge</p>
            <a className="textLink" href="#top">
              Back to top ↑
            </a>
          </div>
          <div className="footerBottom">
            <small>© 2026 Powerpage Education Private Limited</small>
            <div>
              <Link href="/terms">Terms &amp; Conditions</Link>
              <Link href="/privacy">Privacy Policy</Link>
            </div>
          </div>
        </div>
      </footer>
    </>
  );
}
