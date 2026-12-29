import Link from "next/link";
import Brand from "./Brand";
import SiteHeader from "./SiteHeader";
import Hero from "./components/Hero";
import SubjectUniverse from "./components/SubjectUniverse";
import ProductStory from "./components/ProductStory";

export default function Home() {
  return (
    <>
      <SiteHeader />
      <main className="homePage" id="main-content" tabIndex={-1}>
        <Hero />
        <SubjectUniverse />
        <ProductStory />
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
