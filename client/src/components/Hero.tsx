import { useI18n } from '../i18n';
import CountUp from './CountUp';
import HeroNetwork from './HeroNetwork';

export default function Hero() {
  const { t } = useI18n();

  return (
    <section id="hero">
      <HeroNetwork />
      <div className="orb orb1"></div>
      <div className="orb orb2"></div>

      <p className="hero-eyebrow">{t.hero.eyebrow}</p>

      <h1>
        {t.hero.titleStart}
        <span className="accent-word hero-trace">
          {t.hero.titleAccent}
          <svg viewBox="0 0 100 10" preserveAspectRatio="none" aria-hidden="true">
            <path d="M1 7 C 25 3, 60 3, 99 5" />
          </svg>
        </span>
        {t.hero.titleEnd}
      </h1>

      <p className="hero-sub">{t.hero.sub}</p>

      <div className="hero-ctas">
        <a href="#experience" className="btn btn-primary">
          {t.hero.ctaExperience}
        </a>

        <a href="#contact" className="btn btn-ghost">
          {t.hero.ctaContact}
        </a>
      </div>

      <div className="hero-stats">
        {['20', '36+', '20+'].map((value, index) => (
          <div key={t.hero.stats[index]}>
            <div className="stat-num"><CountUp value={parseInt(value, 10)} />{value.endsWith('+') && <span>+</span>}</div>
            <div className="stat-label">{t.hero.stats[index]}</div>
          </div>
        ))}
      </div>
    </section>
  );
}
