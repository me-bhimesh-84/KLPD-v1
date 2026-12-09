import { useCallback, useEffect, useMemo, useState } from "react";
import FaqAccordion from "./components/FaqAccordion";
import HalftoneField from "./components/HalftoneField";
import Header from "./components/Header";
import HoursStory from "./components/HoursStory";
import IntroLoader from "./components/IntroLoader";
import MenuSheet from "./components/MenuSheet";
import PosterArtwork from "./components/PosterArtwork";
import RegistrationNotice from "./components/RegistrationNotice";
import SectionLabel from "./components/SectionLabel";
import TracksTimeline from "./components/TracksTimeline";
import { event, navigation } from "./data/event";
import { useActiveSection } from "./hooks/useActiveSection";
import { useReducedMotion } from "./hooks/useReducedMotion";

export default function App() {
  const [introVisible, setIntroVisible] = useState(true);
  const [menuOpen, setMenuOpen] = useState(false);
  const [registrationOpen, setRegistrationOpen] = useState(false);
  const [sound, setSound] = useState(() => localStorage.getItem("kalpdrishya:sound") === "true");
  const { reduced, setReduced } = useReducedMotion();
  const sectionIds = useMemo(() => navigation.map((item) => item.href.slice(1)), []);
  const activeSection = useActiveSection(sectionIds);

  useEffect(() => {
    localStorage.setItem("kalpdrishya:sound", String(sound));
  }, [sound]);

  const tick = useCallback(() => {
    if (!sound) return;
    try {
      const AudioContextClass =
        window.AudioContext ||
        (window as typeof window & { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
      if (!AudioContextClass) return;
      const context = new AudioContextClass();
      const oscillator = context.createOscillator();
      const gain = context.createGain();
      oscillator.frequency.value = 460;
      oscillator.type = "square";
      gain.gain.setValueAtTime(0.025, context.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, context.currentTime + 0.04);
      oscillator.connect(gain).connect(context.destination);
      oscillator.start();
      oscillator.stop(context.currentTime + 0.04);
      oscillator.addEventListener("ended", () => void context.close());
    } catch {
      // Sound is an optional enhancement.
    }
  }, [sound]);

  const handleRegister = useCallback(() => {
    tick();
    if (event.registrationUrl) {
      window.open(event.registrationUrl, "_blank", "noopener,noreferrer");
      return;
    }
    setRegistrationOpen(true);
  }, [tick]);

  return (
    <>
      <a className="skip-link" href="#main">
        Skip to main content
      </a>
      {introVisible && <IntroLoader reduced={reduced} onComplete={() => setIntroVisible(false)} />}
      <Header
        reduced={reduced}
        sound={sound}
        onToggleMotion={() => {
          tick();
          setReduced(!reduced);
        }}
        onToggleSound={() => setSound(!sound)}
        onMenu={() => {
          tick();
          setMenuOpen(true);
        }}
      />

      <main id="main">
        <section id="home" className="hero">
          <HalftoneField reduced={reduced} />
          <div className="hero__registration-mark mono">SMC / SILICONTECH / 2027</div>
          <div className="hero__copy">
            <p className="hero__kicker">
              <span>Season {event.season}</span>
              <span>Inter-college</span>
            </p>
            <h1>
              <span className="hero__devanagari">क</span>
              <span>ALPDRISHYA</span>
            </h1>
            <div className="hero__subline">
              <span>72 Hours</span>
              <span>Filmmaking Challenge</span>
            </div>
            <p className="hero__date">{event.challengeWindow}</p>
            <div className="hero__actions">
              <button className="button button--yellow" onClick={handleRegister}>
                Register your crew <span aria-hidden="true">↗</span>
              </button>
              <a className="button button--outline" href="#challenge">
                See the challenge <span aria-hidden="true">↓</span>
              </a>
            </div>
          </div>
          <PosterArtwork />
          <div className="hero__scroll mono">
            <span>Scroll to scrub</span>
            <span className="hero__scroll-line" />
          </div>
        </section>

        <section id="challenge" className="challenge page-section">
          <SectionLabel number="01">The challenge</SectionLabel>
          <div className="challenge__grid">
            <div className="challenge__headline">
              <span className="challenge__seven" aria-hidden="true">
                7
              </span>
              <h2>
                Got ideas?
                <br />
                Let’s make
                <br />
                <em>’em move.</em>
              </h2>
            </div>
            <div className="challenge__copy">
              <p className="lead">
                Three days. One surprise brief. No room for the idea that stays in your notes app.
              </p>
              <p>
                Kalpdrishya is an inter-college filmmaking sprint to conceptualize, script, shoot
                and edit an original short film—and design the poster that makes people press play.
              </p>
              <dl className="challenge__facts">
                <div>
                  <dt>Clock</dt>
                  <dd>72:00:00</dd>
                </div>
                <div>
                  <dt>Crew</dt>
                  <dd>{event.teamSize}</dd>
                </div>
                <div>
                  <dt>Output</dt>
                  <dd>1 film + 1 poster</dd>
                </div>
              </dl>
            </div>
          </div>
        </section>

        <section id="tracks" className="tracks page-section">
          <div className="section-heading">
            <SectionLabel number="02">Choose your superpower</SectionLabel>
            <h2>Four tracks. One shared story.</h2>
            <p>Every great film is a timeline of different minds making the same moment land.</p>
          </div>
          <TracksTimeline reduced={reduced} />
        </section>

        <section id="hours" className="hours page-section">
          <div className="section-heading section-heading--split">
            <div>
              <SectionLabel number="03">The 72 hours</SectionLabel>
              <h2>The clock is part of the crew.</h2>
            </div>
            <p>From first thought to final export, every hour changes what the film can become.</p>
          </div>
          <HoursStory reduced={reduced} />
        </section>

        <section id="prizes" className="prizes page-section">
          <SectionLabel number="04">Prizes & key dates</SectionLabel>
          <div className="prizes__intro">
            <h2>
              Make the cut.
              <br />
              Take the <span>prize.</span>
            </h2>
            <div className="prize-pool">
              <span className="mono">Sample prize pool</span>
              <strong>{event.prizePool}</strong>
              <small>Across craft and film awards</small>
            </div>
          </div>
          <div className="date-cards">
            <article>
              <span className="mono">CARD 01 / REGISTER</span>
              <h3>{event.registrationCloses}</h3>
              <p>Registration closes at 23:59 IST.</p>
            </article>
            <article>
              <span className="mono">CARD 02 / CREATE</span>
              <h3>{event.challengeWindow}</h3>
              <p>Brief drop to final submission.</p>
            </article>
            <article>
              <span className="mono">CARD 03 / PREMIERE</span>
              <h3>{event.resultsDate}</h3>
              <p>Winners and official selection announced.</p>
            </article>
          </div>
          <div className="logistics-bar">
            <span>
              Entry <strong>{event.fee}</strong>
            </span>
            <span>
              Team <strong>{event.teamSize}</strong>
            </span>
            <span className="prototype-tag">Prototype content</span>
            <button className="button button--yellow" onClick={handleRegister}>
              Register <span aria-hidden="true">↗</span>
            </button>
          </div>
        </section>

        <section className="presented page-section" aria-labelledby="presented-heading">
          <SectionLabel number="05">Presented by</SectionLabel>
          <div className="presented__logos">
            <div>
              <span className="mono">PRESENTED BY</span>
              <strong id="presented-heading">SMC</strong>
              <small>{event.organizer}</small>
            </div>
            <span className="presented__x">×</span>
            <div>
              <span className="mono">POWERED BY</span>
              <strong>
                SILICON
                <br />
                TECH
              </strong>
              <small>Sample sponsor lockup</small>
            </div>
          </div>
          <div className="recap">
            <p>Last season, the credits rolled on something big.</p>
            <div className="recap__stats">
              <span>
                <strong>38</strong> teams
              </span>
              <span>
                <strong>14</strong> colleges
              </span>
              <span>
                <strong>31</strong> films
              </span>
            </div>
            <small>Illustrative Season 01 metrics for prototype review.</small>
          </div>
        </section>

        <section id="faq" className="faq page-section">
          <div className="section-heading section-heading--split">
            <div>
              <SectionLabel number="06">Before you call action</SectionLabel>
              <h2>Questions, answered.</h2>
            </div>
            <p>
              Full technical specifications and judging weights will arrive with the final rules.
            </p>
          </div>
          <FaqAccordion />
          <div className="rules-soon">
            <span className="mono">RULEBOOK / IN EDIT</span>
            <strong>Full rules coming soon.</strong>
          </div>
        </section>

        <footer className="footer">
          <div className="footer__dots" aria-hidden="true" />
          <p className="mono">FINAL FRAME / 01:12:00</p>
          <h2>THE END</h2>
          <p className="footer__line">Or the beginning of your next film.</p>
          <button className="footer__register" onClick={handleRegister}>
            Register your crew <span aria-hidden="true">↗</span>
          </button>
          <div className="footer__meta">
            <span>{event.instagram}</span>
            <span>{event.email}</span>
            <span>
              {event.organizer} × {event.sponsor}
            </span>
          </div>
          <p className="footer__disclaimer">
            Concept prototype. Dates, fees, prizes, contact details and identity lockups are sample
            content pending approval.
          </p>
        </footer>
      </main>

      <MenuSheet
        open={menuOpen}
        active={activeSection}
        onClose={() => setMenuOpen(false)}
        onRegister={handleRegister}
      />
      <RegistrationNotice open={registrationOpen} onClose={() => setRegistrationOpen(false)} />
    </>
  );
}
