import { useMemo } from "react";
import "./AboutPage.css";
import "../../components/Navbar.css";
import SectionHeader from "../../components/SectionHeader";
import SectionNavigation from "./SectionNavigation";
import FloatingBackButton from "../../components/FloatingBackButton";
import LanguageSwitch from "../../components/LanguageSwitch";
import SeoHead from "../../seo/SeoHead";
import { useI18n } from "../../i18n";
import { rich } from "../../i18n/rich";

const sectionIds = ["about-top", "intro", "my-journey", "transition", "what-drives-me", "technical-leadership", "mentoring", "ai-and-automation", "philosophy", "engineering-principles", "technologies", "looking-ahead", "final-quote"];

const technologies = ["Go", "Java", "Spring Boot", "Node.js", "React", "TypeScript", "Docker", "RabbitMQ", "MongoDB", "PostgreSQL", "MySQL", "Redis", "REST APIs", "Cloud Native", "Git", "CI/CD", "Power Automate", "Copilot Studio", "N8N"];

function Paragraphs({ items }: { items: string[] }) {
  return items.map((item) => <p key={item}>{rich(item)}</p>);
}

function Block({ id, number, title, children }: { id: string; number: string; title: string; children: React.ReactNode }) {
  return (
    <section className="about-block" id={id}>
      <div className="block-title">
        <span>{number}</span>
        <h2>{title}</h2>
      </div>
      {children}
    </section>
  );
}

export default function AboutPage() {
  const { t, to } = useI18n();
  const page = t.aboutPage;
  const navigationItems = useMemo(
    () => sectionIds.map((id, index) => ({ id, label: page.navigation[index] })),
    [page]
  );

  return (
    <>
      <SeoHead page="about" />
      <section id="about-page">
        <FloatingBackButton to={to("/")} label={t.common.backHome} />
        <div className="page-lang-switch"><LanguageSwitch /></div>

        <SectionHeader index="01" title={page.sectionTitle} />

        <div className="about-layout">
          <SectionNavigation items={navigationItems} />

          <main className="about-page">
            <header className="about-hero" id="about-top">
              <span className="about-eyebrow">{page.eyebrow}</span>
              <h1>
                {page.titleLine1}
                <br />
                {page.titleLine2}
              </h1>
              <p className="hero-description">{page.heroDescription}</p>
            </header>

            <section className="about-intro" id="intro">
              <Paragraphs items={page.intro} />
              <blockquote className="about-quote">{page.introQuote}</blockquote>
            </section>

            <Block id="my-journey" number="01" title={page.journeyTitle}>
              <div className="block-content"><Paragraphs items={page.journey} /></div>
            </Block>

            <section className="about-highlight" id="transition">
              <h2>
                {page.transitionLine1}
                <br />
                {page.transitionLine2}
              </h2>
              <p>{page.transition}</p>
            </section>

            <Block id="what-drives-me" number="02" title={page.drivesTitle}>
              <div className="cards-grid">
                {page.drives.map((drive) => (
                  <article className="about-card" key={drive.title}>
                    <div className="card-icon">{drive.icon}</div>
                    <h3>{drive.title}</h3>
                    <p>{drive.text}</p>
                  </article>
                ))}
              </div>
            </Block>

            <Block id="technical-leadership" number="03" title={page.leadershipTitle}>
              <div className="block-content"><Paragraphs items={page.leadership} /></div>
            </Block>

            <Block id="mentoring" number="04" title={page.mentoringTitle}>
              <div className="block-content"><Paragraphs items={page.mentoring} /></div>
            </Block>

            <Block id="ai-and-automation" number="05" title={page.aiTitle}>
              <div className="block-content"><Paragraphs items={page.ai} /></div>
            </Block>

            <section className="about-philosophy" id="philosophy">
              <h2>{page.philosophyTitle}</h2>
              <blockquote><Paragraphs items={page.philosophy} /></blockquote>
            </section>

            <Block id="engineering-principles" number="06" title={page.principlesTitle}>
              <div className="principles-grid">
                {page.principles.map((principle) => (
                  <div className="principle-item" key={principle}>
                    <span>✔</span>
                    <p>{principle}</p>
                  </div>
                ))}
              </div>
            </Block>

            <Block id="technologies" number="07" title={page.technologiesTitle}>
              <div className="tech-tags">
                {[...technologies, ...page.technologies].map((tech) => (
                  <span key={tech} className="tech-chip">{tech}</span>
                ))}
              </div>
            </Block>

            <Block id="looking-ahead" number="08" title={page.aheadTitle}>
              <div className="block-content"><Paragraphs items={page.ahead} /></div>
            </Block>

            <section className="about-closing" id="final-quote">
              <blockquote>
                {page.closing[0]}
                <br />
                <br />
                {page.closing[1]}
              </blockquote>
            </section>
          </main>
        </div>
      </section>
    </>
  );
}
