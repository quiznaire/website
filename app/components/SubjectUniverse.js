"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import Image from "next/image";
import { subjectGroups, allSubjects } from "../subjects-data";

const GOLDEN = Math.PI * (3 - Math.sqrt(5));

export default function SubjectUniverse() {
  const [group, setGroup] = useState("All");
  const [query, setQuery] = useState("");
  const stage = useRef(null);
  const nodes = useRef([]);
  const state = useRef({ ax: -0.25, ay: 0, vx: 0, vy: 0.0035, drag: false, hover: false, lx: 0, ly: 0, size: 600 });
  const filter = useRef({ group: "All", q: "" });

  const points = useMemo(() => {
    const n = allSubjects.length;
    return allSubjects.map((s, i) => {
      const y = 1 - (2 * (i + 0.5)) / n;
      const r = Math.sqrt(1 - y * y);
      const t = GOLDEN * i;
      return { ...s, x: Math.cos(t) * r, y, z: Math.sin(t) * r };
    });
  }, []);

  const matches = (s) => {
    const { group: g, q } = filter.current;
    return (g === "All" || s.group === g) && (!q || s.name.toLowerCase().includes(q) || s.group.toLowerCase().includes(q));
  };

  useEffect(() => {
    filter.current = { group, q: query.trim().toLowerCase() };
  }, [group, query]);

  useEffect(() => {
    const el = stage.current;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const resize = () => {
      state.current.size = el.clientWidth;
      el.style.fontSize = Math.max(9, el.clientWidth * 0.019) + "px";
    };
    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(el);
    let raf;
    const frame = () => {
      const s = state.current;
      if (!s.drag) {
        const auto = reduce || s.hover ? 0 : 0.0035;
        s.vy += (auto - s.vy) * 0.04;
        s.vx *= 0.94;
        s.ay += s.vy;
        s.ax = Math.max(-1.2, Math.min(1.2, s.ax + s.vx));
      }
      const R = s.size * 0.46;
      const cy = Math.cos(s.ay), sy = Math.sin(s.ay), cx = Math.cos(s.ax), sx = Math.sin(s.ax);
      const anyFilter = filter.current.group !== "All" || filter.current.q;
      points.forEach((p, i) => {
        const node = nodes.current[i];
        if (!node) return;
        const x1 = p.x * cy + p.z * sy;
        const z1 = -p.x * sy + p.z * cy;
        const y2 = p.y * cx - z1 * sx;
        const z2 = p.y * sx + z1 * cx;
        const d = (z2 + 1) / 2;
        const on = !anyFilter || matches(p);
        const scale = (0.55 + 0.75 * d) * (on && anyFilter ? 1.2 : 1);
        const opacity = on ? 0.06 + 0.94 * Math.pow(d, 1.7) : 0.03 + 0.07 * d;
        node.style.transform = `translate3d(${x1 * R}px,${y2 * R}px,0) translate(-50%,-50%) scale(${scale})`;
        node.style.opacity = opacity;
        node.style.zIndex = Math.round(d * 100) + (on && anyFilter ? 100 : 0);
        node.style.pointerEvents = d > 0.45 ? "auto" : "none";
      });
      raf = requestAnimationFrame(frame);
    };
    raf = requestAnimationFrame(frame);
    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
    };
  }, [points]);

  const down = (e) => {
    const s = state.current;
    s.drag = true;
    s.lx = e.clientX;
    s.ly = e.clientY;
    e.currentTarget.setPointerCapture?.(e.pointerId);
  };
  const move = (e) => {
    const s = state.current;
    if (!s.drag) return;
    const dx = e.clientX - s.lx, dy = e.clientY - s.ly;
    s.lx = e.clientX;
    s.ly = e.clientY;
    s.ay += dx * 0.006;
    s.ax = Math.max(-1.2, Math.min(1.2, s.ax - dy * 0.006));
    s.vy = dx * 0.002;
    s.vx = -dy * 0.002;
  };
  const up = () => (state.current.drag = false);

  const count = allSubjects.filter((s) => (group === "All" || s.group === group) && (!query.trim() || s.name.toLowerCase().includes(query.trim().toLowerCase()) || s.group.toLowerCase().includes(query.trim().toLowerCase()))).length;

  return (
    <section className="globeSection" id="all-subjects">
      <div className="globeGlow" aria-hidden="true" />
      <div className="shell globeLayout">
        <div className="globeCopy">
          <div className="sectionTag darkTag">Every subject</div>
          <h2>
            A whole world <span>of knowledge.</span>
          </h2>
          <p>
            From quantum physics to cricket, constitutional law to cinema —
            Quiznaire is built to cover every subject, every level and every
            curiosity. Spin the globe and find yours.
          </p>
          <label className="searchBox dark">
            <span className="srOnly">Search subjects</span>
            <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true"><circle cx="11" cy="11" r="7" /><path d="m20 20-4-4" /></svg>
            <input type="search" placeholder="Search any subject…" value={query} onChange={(e) => setQuery(e.target.value)} />
            <em aria-live="polite">{count}</em>
          </label>
          <div className="fieldList" role="group" aria-label="Highlight a field">
            {["All", ...subjectGroups.map((g) => g.name)].map((name) => {
              const hue = subjectGroups.find((g) => g.name === name)?.hue ?? "#fff";
              return (
                <button key={name} className={group === name ? "on" : ""} aria-pressed={group === name} onClick={() => setGroup(name)} style={{ "--c": hue }}>
                  <i aria-hidden="true" />
                  {name}
                </button>
              );
            })}
          </div>
        </div>
        <div className="globeWrap">
          <div
            className="globeStage"
            ref={stage}
            onPointerDown={down}
            onPointerMove={move}
            onPointerUp={up}
            onPointerCancel={up}
            onPointerEnter={() => (state.current.hover = true)}
            onPointerLeave={() => {
              state.current.hover = false;
              state.current.drag = false;
            }}
            role="img"
            aria-label="A rotating globe of subjects. Drag to spin."
          >
            <span className="globeBall" aria-hidden="true" />
            <span className="globeRing ringA" aria-hidden="true" />
            <span className="globeRing ringB" aria-hidden="true" />
            <Image className="globeLogo" src="/logo.png" width={160} height={160} alt="" />
            {points.map((p, i) => (
              <span
                key={p.name + p.group}
                className="globeTag"
                ref={(el) => (nodes.current[i] = el)}
                style={{ "--c": p.hue }}
                aria-hidden="true"
              >
                <i />
                {p.name}
              </span>
            ))}
          </div>
          <p className="globeHint" aria-hidden="true">Drag to spin · Hover to pause</p>
        </div>
      </div>
      <ul className="srOnly">
        {allSubjects.map((s) => (
          <li key={s.name + s.group}>{s.name}</li>
        ))}
      </ul>
    </section>
  );
}
