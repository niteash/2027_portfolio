"use client";
import { useState, useEffect, useRef } from "react";
import { useLanguage } from "../components/LanguageProvider";
import Motion from "../components/Motion";
import LanguageDropdown from "../components/LanguageDropdown";

import CompactActivities from "../components/CompactActivities";
import ClientAvatar from "../components/ClientAvatar";
import PendulumHero from "../components/PendulumHero";

import TechStack, { TechList } from "../components/TechStack";
import { projects, journey } from "../components/portfolio-data";
const faqs = [
  [
    "Are you available for work?",
    "Yes. I’m open to fulltime developer roles, freelance projects, and interesting collaborations worldwide. I’m based in Punjab, India, and available remotely.",
  ],
  [
    "What technologies do you use?",
    "My core stack is React, TypeScript, Node.js, and Python. I also work with Next.js, Tailwind CSS, FastAPI, databases, and AWS. You can explore the full stack below.",
  ],
  [
    "Can you work on an existing project?",
    "Yes. I can help with React interfaces, API integration, multilingual features, performance, or an existing fullstack application. Email me a little context so we can discuss the right scope.",
  ],
  [
    "What is your GSoC experience?",
    "In GSoC 2026, I contributed to Data Umbrella’s Event Board through Open Science Labs. My three merged PRs covered the Django event format field, API validation, and a React format badge and filter.",
  ],
  [
    "How do we start a project?",
    "Send a short email with what you’re building, your goals, and any timing requirements. We can discuss the scope, collaboration, and next steps from there.",
  ],
];
export default function Home() {
  const { t, locale } = useLanguage();

  const [paused, setPaused] = useState(true),
    [time, setTime] = useState(""),
    [selected, setSelected] = useState<number | null>(null),
    [chat, setChat] = useState(false),
    [answer, setAnswer] = useState(
      "Ask about my projects, stack, open source, or availability.",
    ),
    [question, setQuestion] = useState(""),
    [copied, setCopied] = useState(false);
  const [aiBusy, setAiBusy] = useState(false);
  const [aiLive, setAiLive] = useState(false);
  const closeRef = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    const preference = matchMedia("(prefers-reduced-motion: reduce)");
    setPaused(preference.matches);
    const updatePreference = (e: MediaQueryListEvent) => setPaused(e.matches);
    preference.addEventListener("change", updatePreference);
    const tick = () =>
      setTime(
        new Date().toLocaleTimeString("en-GB", { timeZone: "Asia/Kolkata" }),
      );
    tick();
    const timer = setInterval(tick, 1000);
    return () => {
      clearInterval(timer);
      preference.removeEventListener("change", updatePreference);
    };
  }, []);
  useEffect(() => {
    if (selected === null) return;
    const previous = document.activeElement as HTMLElement;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();
    const handler = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSelected(null);
      if (e.key === "Tab") {
        const nodes = Array.from(
          document.querySelectorAll<HTMLElement>(".modal button,.modal a"),
        );
        const first = nodes[0],
          last = nodes[nodes.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last?.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first?.focus();
        }
      }
    };
    document.addEventListener("keydown", handler);
    return () => {
      document.body.style.overflow = prev;
      document.removeEventListener("keydown", handler);
      previous?.focus();
    };
  }, [selected]);
  async function ask(q: string) {
    if (aiBusy || !q.trim()) return;
    setAiBusy(true);
    setAiLive(false);
    setQuestion("");
    try {
      const r = await fetch("/api/portfolio-ai", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ question: q, locale }),
      });
      if (r.ok) {
        const d = await r.json();
        if (d.answer) {
          setAnswer(d.answer);
          setAiLive(true);
          return;
        }
      }
    } catch {
    } finally {
      setAiBusy(false);
    }

    setAnswer(
      /gsoc|source|オープンソース|โอเพนซอร์ส/i.test(q)
        ? faqs[3][1]
        : /hire|available|contact|အလုပ်|依頼|仕事|ร่วมงาน|รับงาน|verfügbar|kontakt/i.test(
              q,
            )
          ? faqs[0][1]
          : /stack|skill|technolog|နည်းပညာ|技術|เทคโนโลยี/i.test(q)
            ? faqs[1][1]
            : /ai|project|ပရောဂျက်|実績|ผลงาน|โครงการ|projekt/i.test(q)
              ? "My work includes multilingual commerce for Pan Tha Zin, KMRL document intelligence with OCR and NLP, an AI trip planner, and an AI food platform that placed second among 150+ teams at ByteBash. Explore Recent Work for the details."
              : "I can help with questions about projects, technology, GSoC, or availability. For anything else, email swa.developer.expert@gmail.com.",
    );
    setQuestion("");
  }
  async function copyEmail() {
    try {
      await navigator.clipboard.writeText("swa.developer.expert@gmail.com");
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      setCopied(false);
    }
  }
  return (
    <>
      <Motion paused={paused} layoutKey={locale} />
      <a className="skip-link" href="#work">
        {t("Skip to projects")}
      </a>
      <div className="scroll-progress" />
      <header className="site-nav">
        <a className="brand" href="#top">
          {t("shwe win aung")}
        </a>
        <nav aria-label={t("Main navigation")}>
          <a href="#work">{t("Projects")}</a>
          <a href="#experience">{t("Experience")}</a>
          <a href="#about">{t("About")}</a>
          <a href="#education">{t("Education")}</a>
        </nav>
        <div className="nav-actions">
          <LanguageDropdown />
          <a className="nav-contact" href="#contact">
            {t("Get in touch")}
            <span>↗</span>
          </a>
        </div>
      </header>
      <main id="top" className={paused ? "motion-paused" : ""}>
        <PendulumHero paused={paused} />
        <section id="work" className="compact-section paper-section">
          <div className="section-bar">
            <h2>{t("Recent work")}</h2>
            <span className="micro">{t("Selected projects")}</span>
          </div>
          <div className="compact-projects">
            {projects.map((p, i) => (
              <article key={p.name} className="compact-project">
                <div>
                  <span className="micro">{t(p.type)}</span>
                  <h3>{p.name}</h3>
                  <p>{t(p.desc)}</p>
                  <TechList compact items={p.tech.split(" · ")} />
                  <div className="project-links">
                    <button onClick={() => setSelected(i)}>
                      {t("Case study ↗")}
                    </button>
                    {p.url && (
                      <a href={p.url} target="_blank" rel="noreferrer">
                        {t("Visit site ↗")}
                      </a>
                    )}
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>
        <section id="about" className="compact-section paper-section">
          <div className="section-bar">
            <h2>{t("A little about me")}</h2>
          </div>
          <p className="compact-summary">
            {t(
              "I build multilingual websites, AI-powered platforms, and government document intelligence across freelance, team, and hackathon environments. The best part is seeing people use what we’ve made.",
            )}
          </p>
          <div id="services">
            <TechStack />
          </div>
        </section>
        <section id="experience" className="compact-section paper-section">
          <div className="section-bar">
            <h2>{t("Experience & activities")}</h2>
            <a
              className="small-link"
              href="https://www.linkedin.com/in/shwe-win-aung/"
              target="_blank"
              rel="noreferrer"
            >
              LinkedIn ↗
            </a>
          </div>
          <div className="compact-timeline">
            {journey.slice(0, 5).map(([date, name, role, desc]) => (
              <article key={name}>
                <time>{date}</time>
                <div>
                  <h3>{t(name)}</h3>
                  <strong>{t(role)}</strong>
                  <p>{t(desc)}</p>
                </div>
              </article>
            ))}
          </div>
          <CompactActivities />
        </section>
        <section id="education" className="compact-section paper-section">
          <div className="section-bar">
            <h2>{t("EDUCATION")}</h2>
          </div>
          <div className="compact-timeline">
            <article>
              <time>2026 — 2028</time>
              <div>
                <h3>{t("University of Delhi")}</h3>
                <p>{t("Master of Computer Applications")}</p>
              </div>
            </article>
            <article>
              <time>2023 — 2026</time>
              <div>
                <h3>{t("Lovely Professional University")}</h3>
                <p>{t("BSc Information Technology")}</p>
              </div>
            </article>
          </div>
        </section>
        <section className="reviews-section paper-section">
          <div className="section-bar">
            <h2>{t("A few kind words")}</h2>
            <a
              className="small-link"
              href="mailto:swa.developer.expert@gmail.com?subject=Portfolio%20reference"
            >
              {t("Leave a reference ↗")}
            </a>
          </div>
          <div className="review-grid">
            <blockquote>
              <span className="micro">★★★★★</span>
              <p>
                {t(
                  "“The process was well-organised, communication was clear, and the results exceeded my expectations.”",
                )}
              </p>
              <footer>
                <ClientAvatar
                  src="/clients/kay-zin-htoo-naing.jpg"
                  initials="KZ"
                />
                <div className="client-identity">
                  {t("Kay Zin Htoo Naing")}
                  <span>{t("Fullstack client")}</span>
                </div>
              </footer>
            </blockquote>
            <blockquote>
              <span className="micro">★★★★★</span>
              <p>
                {t(
                  "“Immediately accessible and much more elegant. Easy to navigate, brand-aligned, delivered exactly as requested.”",
                )}
              </p>
              <footer>
                <ClientAvatar
                  src="/clients/sai-lain-leng-fha.jpg"
                  initials="SL"
                />
                <div className="client-identity">
                  {t("Sai Lain Leng Fha")}
                  <span>{t("Pann Tha Zin · Building materials")}</span>
                </div>
              </footer>
            </blockquote>
          </div>
        </section>
        <section id="contact" className="contact-section dark-section">
          <div className="section-bar">
            <h2>{t("Have something in mind?")}</h2>
            <span className="available">
              <i />
              {t("AVAILABLE FOR WORK")}
            </span>
          </div>
          <div className="contact-intro">
            <p>
              {t("Fulltime, freelance, or a good idea.")}
              <br />
              {t("Let’s talk about what comes next.")}
            </p>
            <div>
              <a
                className="contact-cta"
                href="mailto:swa.developer.expert@gmail.com"
              >
                {t("Email me")}
                <span>↗</span>
              </a>
              <a
                className="resume-link"
                href="/SHWE WIN AUNG - FullStack Developer_Resume.pdf"
                download
              >
                {t("Download resume ↓")}
              </a>
            </div>
          </div>
          <a
            className="contact-title"
            href="mailto:swa.developer.expert@gmail.com"
          >
            {t("let’s work")}
            <br />
            {t("together")}
            <span>↗</span>
          </a>
          <div className="contact-meta">
            <span className="micro">
              {t("PUNJAB, INDIA ·")}
              {time || "—"}
              {t("IST")}
            </span>
            <span className="micro">
              {t("OPEN TO OPPORTUNITIES WORLDWIDE")}
            </span>
            <button className="small-link" onClick={copyEmail}>
              {t(copied ? "Email copied ✓" : "Copy email ↗")}
            </button>
          </div>
        </section>
      </main>
      <footer className="site-footer dark-section">
        <div className="footer-grid">
          <div>
            <span className="micro">{t("NAVIGATION")}</span>
            <a href="#work">{t("Projects")}</a>
            <a href="#experience">{t("Experience")}</a>
            <a href="#education">{t("EDUCATION")}</a>
            <a href="#top">{t("Back to top ↑")}</a>
          </div>
          <div>
            <span className="micro">{t("ELSEWHERE")}</span>
            <a
              href="https://github.com/niteash"
              target="_blank"
              rel="noreferrer"
            >
              {t("GitHub ↗")}
            </a>
            <a
              href="https://linkedin.com/in/shwe-win-aung"
              target="_blank"
              rel="noreferrer"
            >
              {t("LinkedIn ↗")}
            </a>
          </div>
          <div>
            <span className="micro">{t("CONTACT")}</span>
            <a href="mailto:swa.developer.expert@gmail.com">
              {t("swa.developer.expert@gmail.com")}
            </a>
            <span>{t("Usually replies within 24 hours.")}</span>
          </div>
        </div>
        <div className="footer-bottom">
          <span>{t("© 2026 SHWE WIN AUNG")}</span>
          <button aria-pressed={paused} onClick={() => setPaused(!paused)}>
            {t(paused ? "Play motion" : "Pause motion")}
          </button>
          <span>{t("FROM MYANMAR, TO THE WORLD.")}</span>
        </div>
      </footer>
      <button
        className="chat-trigger"
        onClick={() => setChat(!chat)}
        aria-expanded={chat}
      >
        {t("✦ Ask my portfolio")}
      </button>
      {chat && (
        <aside className="chat" data-lenis-prevent>
          <div className="chat-head">
            <strong>{t("AI portfolio assistant")}</strong>
            <button aria-label={t("Close Q&A")} onClick={() => setChat(false)}>
              ×
            </button>
          </div>
          <small>
            {t(aiLive ? "AI-generated answer" : "Portfolio FAQ mode")}
          </small>
          <p aria-live="polite">
            {aiBusy ? t("Thinking…") : aiLive ? answer : t(answer)}
          </p>
          <div className="suggestions">
            {[
              "What is your tech stack?",
              "Tell me about your AI projects",
              "Are you available to hire?",
              "What is your GSoC work?",
            ].map((q) => (
              <button key={q} onClick={() => ask(q)}>
                {t(q)} ↗
              </button>
            ))}
          </div>
          <form
            onSubmit={(e) => {
              e.preventDefault();
              ask(question);
            }}
          >
            <input
              aria-label={t("Ask about Shwe")}
              value={question}
              onChange={(e) => setQuestion(e.target.value)}
              placeholder={t("Ask about my work…")}
              required
            />
            <button disabled={aiBusy} aria-label={t("Send question")}>
              →
            </button>
          </form>
        </aside>
      )}
      {selected !== null && (
        <div
          className="modal-backdrop"
          data-lenis-prevent
          onClick={() => setSelected(null)}
        >
          <div
            className="modal"
            role="dialog"
            aria-modal="true"
            aria-labelledby="case-title"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              ref={closeRef}
              className="close"
              onClick={() => setSelected(null)}
              aria-label={t("Close case study")}
            >
              ×
            </button>
            <img
              className="case-cover"
              src={projects[selected].image}
              alt={t(projects[selected].imageAlt)}
              width="1200"
              height="800"
            />
            <div className="case-body">
              <span className="micro">
                {t("PROJECT 0")}
                {selected + 1} / {t(projects[selected].type)}
              </span>
              <h2 id="case-title">{projects[selected].name}</h2>
              <span className="project-result">
                {t(projects[selected].metric)}
              </span>
              <p>{t(projects[selected].desc)}</p>
              <TechList items={projects[selected].tech.split(" · ")} />
              {selected === 0 && (
                <blockquote className="case-testimonial">
                  <span className="micro">
                    {t("CLIENT TESTIMONIAL · ★★★★★")}
                  </span>
                  <p>
                    {t(
                      "“Immediately accessible and much more elegant. Easy to navigate, brand-aligned, delivered exactly as requested.”",
                    )}
                  </p>
                  <footer>
                    {t("Sai Lain Leng Fha")}
                    <span>{t("· Pann Tha Zin · Building materials")}</span>
                  </footer>
                </blockquote>
              )}
              <div className="modal-links">
                {projects[selected].url && (
                  <a
                    className="contact-cta"
                    href={projects[selected].url!}
                    target="_blank"
                    rel="noreferrer"
                  >
                    {t("Visit website ↗")}
                  </a>
                )}
                {projects[selected].repo ? (
                  <a
                    href={projects[selected].repo!}
                    target="_blank"
                    rel="noreferrer"
                  >
                    {t("View source ↗")}
                  </a>
                ) : (
                  <a href="mailto:swa.developer.expert@gmail.com?subject=AI%20Trip%20Planner">
                    {t("Ask about this project ↗")}
                  </a>
                )}
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
