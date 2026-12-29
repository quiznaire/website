"use client";

import { useEffect, useRef, useState } from "react";
import Brand from "./Brand";

export default function SiteHeader() {
  const [menu, setMenu] = useState(false);
  const trigger = useRef(null);
  const navigation = useRef(null);
  useEffect(() => {
    if (!menu) return;
    const closeOnEscape = (event) => {
      if (event.key === "Escape") {
        setMenu(false);
        trigger.current?.focus();
      }
    };
    const closeOutside = (event) => {
      if (!navigation.current?.contains(event.target)) setMenu(false);
    };
    const desktop = window.matchMedia("(min-width: 1081px)");
    const closeOnDesktop = (event) => {
      if (event.matches) setMenu(false);
    };
    document.addEventListener("keydown", closeOnEscape);
    document.addEventListener("pointerdown", closeOutside);
    desktop.addEventListener("change", closeOnDesktop);
    return () => {
      document.removeEventListener("keydown", closeOnEscape);
      document.removeEventListener("pointerdown", closeOutside);
      desktop.removeEventListener("change", closeOnDesktop);
    };
  }, [menu]);
  return (
    <header className="siteHeader">
      <nav
        ref={navigation}
        className="nav"
        aria-label="Primary navigation"
      >
        <Brand
          href="#top"
          ariaLabel="Quiznaire home – Empowering Talent, Rewarding Knowledge"
          slogan="Empowering Talent, Rewarding Knowledge"
        />
        <button
          ref={trigger}
          className={`menuButton ${menu ? "active" : ""}`}
          onClick={() => setMenu((value) => !value)}
          aria-label={menu ? "Close menu" : "Open menu"}
          aria-expanded={menu}
          aria-controls="primary-links"
        >
          <span />
          <span />
          <span />
        </button>
        <div className={`links ${menu ? "open" : ""}`} id="primary-links">
          <a href="#benefits" onClick={() => setMenu(false)}>
            Benefits
          </a>
          <a href="#all-subjects" onClick={() => setMenu(false)}>
            Subjects
          </a>
          <a href="#businesses" onClick={() => setMenu(false)}>
            Businesses
          </a>
          <a href="#institutes" onClick={() => setMenu(false)}>
            Institutes
          </a>
          <a href="#coaching" onClick={() => setMenu(false)}>
            Coaching
          </a>
          <a
            className="navPlay"
            href="#get-app"
            onClick={() => setMenu(false)}
          >
            Get the app <span aria-hidden="true">→</span>
          </a>
        </div>
      </nav>
    </header>
  );
}
