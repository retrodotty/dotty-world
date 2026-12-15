"use client";

import { useEffect, useState } from "react";
import Image from "next/image";

const github = "https://github.com/retrodotty";
const repo = `${github}/retrodotty`;
const issue = `${repo}/issues/1`;
const ecgTrace = "M0 80 H72 L84 78 L96 82 H126 L137 74 L145 91 L157 20 L171 142 L184 64 L196 81 H255 L267 79 L279 82 H330 L342 77 L354 83 H384 L395 73 L403 92 L415 16 L429 145 L442 63 L454 81 H516 L528 79 L540 82 H590 L602 77 L614 83 H644 L655 74 L663 91 L675 21 L689 141 L702 65 L714 80 H720";

const notes = [
  { n: "01", title: "The in-between", copy: "A foot in a forgotten decade. An eye on the strange little details of now." },
  { n: "02", title: "The curious eye", copy: "Clues, hidden corners, and things that don't quite belong. Look twice." },
  { n: "03", title: "The open reel", copy: "An unfinished story is an invitation. The archive is small, but it's only the beginning." },
  { n: "04", title: "The quiet signal", copy: "Tuning in from another decade, one flicker, frame, and question at a time." },
];

function Arrow({ diagonal = false }: { diagonal?: boolean }) {
  return <span aria-hidden="true" className="arrow">{diagonal ? "↗" : "→"}</span>;
}

export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [frequency, setFrequency] = useState(48);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      }),
      { threshold: 0.12 },
    );
    document.querySelectorAll(".reveal").forEach((element) => observer.observe(element));
    return () => observer.disconnect();
  }, []);

  const closeMenu = () => setMenuOpen(false);

  return (
    <main>
      <div className="topline"><span>Independent broadcast · Est. whenever</span><span>Somewhere between then &amp; now <i>●</i></span></div>
      <header className="nav-wrap">
        <a className="wordmark" href="#top" aria-label="Dotty World home"><span className="wordmark-dot">d.</span><span>DOTTY<br />WORLD</span></a>
        <button className="menu-toggle" aria-expanded={menuOpen} aria-label="Toggle navigation" onClick={() => setMenuOpen(!menuOpen)}>
          <span /> <span />
        </button>
        <nav className={menuOpen ? "nav-links open" : "nav-links"} aria-label="Main navigation">
          <a href="#story" onClick={closeMenu}>The story</a>
          <a href="#clues" onClick={closeMenu}>Field notes</a>
          <a href="#archive" onClick={closeMenu}>The archive</a>
          <a href="#tuner" onClick={closeMenu}>Tune in</a>
          <a className="nav-cta" href={github} target="_blank" rel="noreferrer" onClick={closeMenu}>Find me on GitHub <Arrow diagonal /></a>
        </nav>
      </header>

      <section className="hero page-pad" id="top">
        <div className="hero-kicker"><span className="eyebrow">A small world of its own</span><span className="recording"><span className="recording-dot" /> TRANSMITTING / 1954</span></div>
        <h1>THE SPACE<br />BETWEEN <em>then</em><br /><span className="and">&amp;</span> <span className="reality">reality.</span></h1>
        <div className="hero-bottom">
          <div className="hero-index"><span>NO. 001</span><span>A CHARACTER STUDY<br />IN FOUR LITTLE CLUES</span></div>
          <p className="hero-intro">A curious girl in a polka-dot dress, wandering somewhere between Maple Street and the modern world.</p>
          <a className="round-link" href="#story" aria-label="Explore the story"><Arrow /></a>
        </div>
        <div className="hero-art" aria-label="A film frame from Dotty's world">
          <div className="film-top"><span>DOTTY PICTURES PRESENTS</span><span>REEL 01 · 35MM</span></div>
          <div className="film-image" onMouseMove={(event) => {
            const frame = event.currentTarget.getBoundingClientRect();
            const x = (event.clientX - frame.left) / frame.width;
            const y = (event.clientY - frame.top) / frame.height;
            event.currentTarget.style.setProperty("--tilt-x", `${(0.5 - y) * 6}deg`);
            event.currentTarget.style.setProperty("--tilt-y", `${(x - 0.5) * 7}deg`);
          }} onMouseLeave={(event) => {
            event.currentTarget.style.setProperty("--tilt-x", "0deg");
            event.currentTarget.style.setProperty("--tilt-y", "0deg");
          }}>
            <div className="film-sun" />
            <div className="film-street"><span>MAPLE STREET</span><span>ANYWHERE, USA</span></div>
            <div className="portrait-frame"><Image src="https://avatars.githubusercontent.com/u/55120009?v=4" alt="Dotty's GitHub avatar" width={256} height={256} sizes="(max-width: 620px) 45vw, 240px" /></div>
            <div className="film-caption">SHE WAS HERE<br /><b>JUST A MOMENT AGO.</b></div>
            <span className="film-crosshair">✳</span>
          </div>
          <div className="film-bottom"><span>PLEASE STAND BY</span><span>◉ SOUND ON FILM</span><span>FRAME 02:14</span></div>
          <span className="art-note">A still from somewhere else<br />FIG. 01 — THE FIRST SIGHTING</span>
          <span className="art-sticker">FIVE MINUTES<br />UNACCOUNTED FOR</span>
        </div>
        <div className="hero-side-note">A STORY THAT GOT<br />LOST IN THE STATIC <span>↘</span></div>
      </section>

      <section className="story section-pad" id="story">
        <div className="section-label reveal"><span>01 / THE STORY</span><span>AN INTRODUCTION</span></div>
        <div className="story-grid">
          <h2 className="reveal">Oh!<br />You <span>found</span><br />me.</h2>
          <div className="story-copy reveal">
            <p className="story-lead">Straight from a forgotten 1950s reel, I’m Dotty—just a curious girl in a polka-dot dress wandering somewhere between Maple Street and the modern world.</p>
            <p>There are things that don&apos;t line up. A frame missing here. A strange noise upstairs. Maybe nothing at all. Then again, maybe that&apos;s where the story starts.</p>
            <a className="text-link" href={repo} target="_blank" rel="noreferrer">Read the original note <Arrow diagonal /></a>
          </div>
        </div>
        <div className="story-stamp reveal"><span>“</span><p>Stay curious...<br />you never know what’s<br />hiding behind the curtain.</p><span className="stamp-label">— DOTTY’S HOUSE RULE</span></div>
      </section>

      <section className="clues section-pad" id="clues">
        <div className="section-label reveal"><span>02 / FIELD NOTES</span><span>THINGS TO KEEP IN MIND</span></div>
        <div className="clues-heading reveal"><h2>FOUR LITTLE<br /><em>clues.</em></h2><p>Somewhere in the static,<br />a pattern begins to form.</p></div>
        <div className="clue-list">
          {notes.map((note) => <article className="clue reveal" key={note.n}><span className="clue-number">{note.n}</span><h3>{note.title}</h3><p>{note.copy}</p><span className="clue-mark">✳</span></article>)}
        </div>
        <div className="clues-foot"><span>COLLECTED FROM DOTTY’S PROFILE</span><span>NOTHING HERE IS AN ACCIDENT <i>↗</i></span></div>
      </section>

      <section className="archive section-pad" id="archive">
        <div className="section-label reveal"><span>03 / THE ARCHIVE</span><span>ONE OPEN REEL</span></div>
        <div className="archive-feature reveal">
          <div className="archive-art">
            <div className="archive-sprocket top" /><div className="archive-sprocket bottom" />
            <span className="archive-label">CASE FILE · 001</span><span className="archive-time">02:14<br /><i>↓</i><br />02:19</span>
            <span className="archive-question">WHAT<br />HAPPENED<br /><em>HERE?</em></span>
            <span className="archive-tape">MISSING FRAMES</span>
          </div>
          <div className="archive-copy"><span className="eyebrow">THE FIRST OPEN CASE <i>●</i></span><h2>Something<br />is missing.</h2><p>Between 02:14 and 02:19, five minutes disappear from the reel. Dotty noticed. The archive has one open case—and a place for the next clue.</p><a className="dark-button" href={issue} target="_blank" rel="noreferrer">Open case file on GitHub <Arrow diagonal /></a><span className="case-meta">FILED DEC 14 · 2026 &nbsp;&nbsp; / &nbsp;&nbsp; UNSOLVED</span></div>
        </div>
        <div className="archive-aside reveal"><span>THE ENTIRE COLLECTION, SO FAR</span><span><b>01</b> repository</span><span><b>01</b> star</span><a href={`${github}?tab=repositories`} target="_blank" rel="noreferrer">Browse the shelves <Arrow diagonal /></a></div>
      </section>

      <section className="tuner section-pad" id="tuner">
        <div className="section-label reveal"><span>04 / SHORTWAVE  ·  1954</span><span>KEEP ONE EAR OPEN</span></div>
        <div className="tuner-grid">
          <div className="tuner-copy reveal">
            <span className="eyebrow">A MESSAGE IN THE STATIC <i>●</i></span>
            <h2>Turn the dial.<br /><em>Find the voice.</em></h2>
            <p>There&apos;s a signal somewhere in here. Move slowly. The best clues don&apos;t come in clearly the first time.</p>
            <div className="tuner-transcript" aria-live="polite" aria-atomic="true">
              <span>{frequency < 30 ? "NO CARRIER" : frequency < 58 ? "WEAK SIGNAL" : frequency < 81 ? "SIGNAL FOUND" : "MESSAGE DECODED"}</span>
              <strong>{frequency < 30 ? "//// THE AIR IS QUIET ////" : frequency < 58 ? "M...LE ST...T. ARE YOU THERE?" : frequency < 81 ? "MISSING FRAMES / 02:14—02:19" : "NEVER IGNORE A STRANGE NOISE IN THE ATTIC."}</strong>
            </div>
          </div>
          <div className="radio-wrap reveal">
            <div className="radio-case">
              <div className="radio-header"><span>DOTTY RADIO CO.</span><span>MODEL 1954</span></div>
              <div className="radio-dial" aria-hidden="true">
                <div className="dial-labels"><span>53</span><span>70</span><span>90</span><span>110</span><span>130</span><span>160</span></div>
                <div className="dial-track"><div className="dial-ticks" /><span className="dial-needle" style={{ left: `${6 + frequency * 0.88}%` }} /></div>
                <div className="dial-band"><span>AM</span><span>530 — 1600 KC</span></div>
              </div>
              <div className="radio-lower">
                <div className="radio-speaker" aria-hidden="true"><span /><span /><span /><span /><span /><span /><span /><span /><span /><span /><span /><span /><span /><span /><span /><span /></div>
                <div className="radio-knob-wrap"><span>FREQUENCY</span><div className="radio-knob" style={{ transform: `rotate(${frequency * 2.5 - 65}deg)` }}><i /></div><span>TUNE</span></div>
              </div>
              <label className="sr-only" htmlFor="frequency">Tune the radio to find Dotty’s message</label>
              <input id="frequency" className="frequency-slider" type="range" min="0" max="100" value={frequency} onChange={(event) => setFrequency(Number(event.target.value))} aria-valuetext={frequency >= 81 ? "Message decoded" : frequency >= 58 ? "Signal found" : "Searching for signal"} />
              <div className="radio-footer"><span>✳ IF FOUND, RETURN TO MAPLE STREET</span><span>VOL. 01</span></div>
            </div>
            <span className="radio-caption">FIG. 02 &nbsp; · &nbsp; DON&apos;T ADJUST THE ANTENNA</span>
          </div>
        </div>
      </section>

      <section className="signal section-pad">
        <div className="signal-content reveal"><span className="eyebrow">A NOTE FROM THE ARCHIVIST</span><h2>Every good story<br />starts with a <em>signal.</em></h2><p>Hear something? Find a frame? The line is open. The story is yours to follow.</p><a className="light-button" href={issue} target="_blank" rel="noreferrer">Leave a clue <Arrow diagonal /></a></div>
        <div className="signal-wave" aria-hidden="true"><span>·  ·  ·  ·  ·  ·  ·  ·  ·  ·  ·  ·</span><svg viewBox="0 0 720 160" preserveAspectRatio="none"><path className="signal-echo" d={ecgTrace} /><path id="signal-path" className="signal-line" d={ecgTrace} /><circle className="signal-pulse" r="4"><animateMotion dur="4.8s" repeatCount="indefinite" path={ecgTrace} /></circle><circle className="signal-pulse signal-pulse-late" r="2.5"><animateMotion dur="4.8s" begin="-2.4s" repeatCount="indefinite" path={ecgTrace} /></circle></svg><span>·  ·  ·  ·  ·  ·  ·  ·  ·  ·  ·  ·</span></div>
      </section>

      <footer className="footer section-pad">
        <div className="footer-top"><a className="wordmark footer-mark" href="#top"><span className="wordmark-dot">d.</span><span>DOTTY<br />WORLD</span></a><p>Somewhere between<br />the flicker &amp; the film.</p><a className="back-top" href="#top">BACK TO THE BEGINNING <span>↑</span></a></div>
        <div className="footer-bottom"><span>© DOTTY WORLD · A WORK IN PROGRESS</span><div><a href={github} target="_blank" rel="noreferrer">GITHUB <Arrow diagonal /></a><a href={repo} target="_blank" rel="noreferrer">THE README <Arrow diagonal /></a></div><span>MADE OF QUESTIONS &amp; FILM GRAIN</span></div>
      </footer>
    </main>
  );
}
