import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import type { CSSProperties } from "react";
import filmSet from "./assets/film-set.jpg";
import filmmaker from "./assets/filmmaker.jpg";
import CinemaFrame from "./components/CinemaFrame";
import FaqAccordion from "./components/FaqAccordion";
import FilmGrain from "./components/FilmGrain";
import FilmstripMarquee from "./components/FilmstripMarquee";
import Header from "./components/Header";
import HoursStory from "./components/HoursStory";
import IntroLoader from "./components/IntroLoader";
import MaskedHeading from "./components/MaskedHeading";
import MenuSheet from "./components/MenuSheet";
import RegistrationNotice from "./components/RegistrationNotice";
import SectionLabel from "./components/SectionLabel";
import ShaderBackdrop from "./components/ShaderBackdrop";
import Timecode from "./components/Timecode";
import TracksTimeline from "./components/TracksTimeline";
import Wordmark from "./components/Wordmark";
import { event, navigation } from "./data/event";
import { useActiveSection } from "./hooks/useActiveSection";
import { useReducedMotion } from "./hooks/useReducedMotion";
import { useReveal } from "./hooks/useReveal";

const delay = (ms: number) => ({ "--d": `${ms}ms` }) as CSSProperties;
const introStills = [filmSet, filmmaker, filmSet];

export default function App() {
  const [introVisible, setIntroVisible] = useState(true);
  const [menuOpen, setMenuOpen] = useState(false);
  const [registrationOpen, setRegistrationOpen] = useState(false);
  const [sound, setSound] = useState(() => localStorage.getItem("kalpdrishya:sound") === "true");
  const { reduced, setReduced } = useReducedMotion();
  const sectionIds = useMemo(() => navigation.map((item) => item.href.slice(1)), []);
  const activeSection = useActiveSection(sectionIds);
  const heroRef = useRef<HTMLElement>(null);
  const footerRef = useRef<HTMLElement>(null);
  const finishIntro = useCallback(() => setIntroVisible(false), []);

  useReveal(reduced, !introVisible);

  useEffect(() => {
    localStorage.setItem("kalpdrishya:sound", String(sound));
  }, [sound]);

  // Pointer position drives the wordmark's chromatic offset layers.
  useEffect(() => {
    const targets = [heroRef.current, footerRef.current].filter((target): target is HTMLElement =>
      Boolean(target),
    );
    const apply = (x: number, y: number) =>
      targets.forEach((target) => {
        target.style.setProperty("--mx", x.toFixed(3));
        target.style.setProperty("--my", y.toFixed(3));
      });
    if (reduced) {
      apply(0, 0);
      return;
    }
    let frame = 0;
    let x = 0;
    let y = 0;
    const move = (pointer: PointerEvent) => {
      x = (pointer.clientX / window.innerWidth) * 2 - 1;
      y = (pointer.clientY / window.innerHeight) * 2 - 1;
      if (!frame)
        frame = requestAnimationFrame(() => {
          frame = 0;
          apply(x, y);
        });
    };
    window.addEventListener("pointermove", move, { passive: true });
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("pointermove", move);
    };
  }, [reduced]);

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
      {introVisible && (
        <IntroLoader reduced={reduced} stills={introStills} onComplete={finishIntro} />
      )}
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
        <section id="home" ref={heroRef} className="hero">
          <ShaderBackdrop image={filmSet} play={!introVisible} reduced={reduced} />
          <div className="hero__viewfinder" aria-hidden="true">
            <span />
            <span />
            <span />
            <span />
          </div>
          <div className="hero__hud hero__hud--top mono" aria-hidden="true">
            <span className="rec">● REC</span>
            <Timecode running={!introVisible && !reduced} />
            <span>ISO 800 / 24 FPS</span>
          </div>

          <div className="hero__content">
            <p className="hero__kicker" data-reveal="rise">
              <span>{event.organizer}</span>
              <i aria-hidden="true" />
              <b>Season {event.season}</b>
            </p>
            <h1 className="hero__title">
              <span className="sr-only">Kalpdrishya Season {event.season}</span>
              <Wordmark
                id="hero-mark"
                parts={[{ text: "क", devanagari: true }, { text: "ALPDRISHYA" }]}
                image={filmSet}
                fontSize={236}
                height={196}
                play={!introVisible}
                reduced={reduced}
              />
            </h1>
            <p className="hero__subline" data-reveal="wipe" style={delay(450)}>
              <strong>72 Hours</strong>
              <span className="hero__subline-mark" aria-hidden="true">
                ✦
              </span>
              <span>Filmmaking Challenge</span>
            </p>
            <p className="hero__date mono" data-reveal="rise" style={delay(650)}>
              {event.challengeWindow} · Inter-college
            </p>
            <div className="hero__actions" data-reveal="rise" style={delay(800)}>
              <button className="button button--yellow" onClick={handleRegister}>
                Register your crew <span aria-hidden="true">↗</span>
              </button>
              <a className="button button--outline" href="#challenge">
                See the challenge <span aria-hidden="true">↓</span>
              </a>
            </div>
          </div>

          <div className="hero__hud hero__hud--bottom mono" aria-hidden="true">
            <span>Presented by SMC</span>
            <span>Scroll to roll ↓</span>
            <span>Powered by {event.sponsor}</span>
          </div>
        </section>

        <FilmstripMarquee items={["Write", "Shoot", "Edit", "Design", "Submit"]} />

        <section id="challenge" className="challenge page-section">
          <SectionLabel number="01">The challenge</SectionLabel>
          <div className="challenge__stage">
            <span className="challenge__seven" aria-hidden="true">
              7
            </span>
            <MaskedHeading lines={["Got ideas?", "Let’s make", <em key="move">’em move.</em>]} />
          </div>
          <p className="challenge__lead" data-reveal="rise">
            Three days. One surprise brief. No room for the idea that stays in your notes app.
          </p>
          <p className="challenge__body" data-reveal="rise" style={delay(120)}>
            Kalpdrishya is an inter-college filmmaking sprint to conceptualize, script, shoot and
            edit an original short film—and design the poster that makes people press play.
          </p>
          <dl className="challenge__facts" data-reveal="rise" style={delay(220)}>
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
          <CinemaFrame image={filmmaker} reduced={reduced} />
        </section>

        <section id="tracks" className="tracks page-section">
          <div className="section-heading">
            <SectionLabel number="02">Choose your superpower</SectionLabel>
            <MaskedHeading lines={["Four tracks.", "One shared story."]} />
            <p data-reveal="rise" style={delay(200)}>
              Every great film is a timeline of different minds making the same moment land.
            </p>
          </div>
          <TracksTimeline reduced={reduced} />
        </section>

        <section id="hours" className="hours page-section">
          <div className="section-heading">
            <SectionLabel number="03">The 72 hours</SectionLabel>
            <MaskedHeading lines={["The clock is", "part of the crew."]} />
            <p data-reveal="rise" style={delay(200)}>
              From first thought to final export, every hour changes what the film can become.
            </p>
          </div>
          <HoursStory reduced={reduced} />
        </section>

        <FilmstripMarquee
          tone="magenta"
          reverse
          items={[
            `Registration closes ${event.registrationCloses}`,
            `${event.prizePool} prize pool`,
            `${event.teamSize} per crew`,
            "72 hours",
          ]}
        />

        <section id="prizes" className="prizes page-section">
          <SectionLabel number="04">Prizes & key dates</SectionLabel>
          <div className="prizes__intro">
            <MaskedHeading
              lines={[
                "Make the cut.",
                <>
                  Take the <span className="accent">prize.</span>
                </>,
              ]}
            />
            <div className="prize-pool" data-reveal="rise" style={delay(200)}>
              <span className="mono">Sample prize pool</span>
              <strong>{event.prizePool}</strong>
              <small>Across craft and film awards</small>
            </div>
          </div>
          <div className="date-cards" data-reveal="rise">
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
          <div className="logistics-bar" data-reveal="rise" style={delay(150)}>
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
            <div data-reveal="dots">
              <span className="mono">PRESENTED BY</span>
              <strong id="presented-heading">SMC</strong>
              <small>{event.organizer}</small>
            </div>
            <span className="presented__x" aria-hidden="true">
              ×
            </span>
            <div data-reveal="dots" style={delay(200)}>
              <span className="mono">POWERED BY</span>
              <strong>
                SILICON
                <br />
                TECH
              </strong>
              <small>Sample sponsor lockup</small>
            </div>
          </div>
          <div className="recap" data-reveal="rise">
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
          <div className="section-heading">
            <SectionLabel number="06">Before you call action</SectionLabel>
            <MaskedHeading lines={["Questions,", "answered."]} />
            <p data-reveal="rise" style={delay(200)}>
              Full technical specifications and judging weights will arrive with the final rules.
            </p>
          </div>
          <div data-reveal="rise">
            <FaqAccordion />
          </div>
          <div className="rules-soon">
            <span className="mono">RULEBOOK / IN EDIT</span>
            <strong>Full rules coming soon.</strong>
          </div>
        </section>

        <footer ref={footerRef} className="footer">
          <ShaderBackdrop
            className="footer__shader"
            image={filmmaker}
            play={!introVisible}
            reduced={reduced}
            dotSize={9}
          />
          <p className="mono">FINAL FRAME / 01:12:00</p>
          <h2 className="footer__title">
            <span className="sr-only">The end</span>
            <Wordmark
              id="end-mark"
              parts={[{ text: "THE END" }]}
              image={filmSet}
              fontSize={380}
              height={290}
              playInView
              reduced={reduced}
            />
          </h2>
          <p className="footer__line" data-reveal="rise">
            Or the beginning of your next film.
          </p>
          <button
            className="footer__register"
            onClick={handleRegister}
            data-reveal="rise"
            style={delay(150)}
          >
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

      <FilmGrain reduced={reduced} />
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
