import { Link } from "react-router-dom";
import type { CSSProperties } from "react";
import SectionHeader from "./SectionHeader";
import CountUp from "./CountUp";
import { getCompanies } from "./carrousel/experienceData";
import { useI18n } from "../i18n";
import "./carrousel/Experience.css";

const statValues = ["20", "36+", "6", "5"];

export default function ExperienceOverview() {
  const { lang, t, to } = useI18n();
  const companies = getCompanies(lang);

  return (
    <section id="experience" className="experience-overview">
      <SectionHeader index="04" title={t.overview.title} />

      <div className="experience-overview-heading">
        <div>
          <h2>{t.overview.heading}</h2>
          <p>{t.overview.intro}</p>
        </div>
        <Link className="experience-overview-link" to={to('/sections/experience')}>
          {t.overview.link} <span aria-hidden="true">→</span>
        </Link>
      </div>

      <div className="experience-overview-stats">
        {statValues.map((value, index) => (
          <div className="experience-overview-stat" key={t.overview.stats[index]}>
            <strong>
              <CountUp value={parseInt(value, 10)} />
              {value.endsWith("+") && "+"}
            </strong>
            <span>{t.overview.stats[index]}</span>
          </div>
        ))}
      </div>

      <div className="experience-overview-grid">
        {companies.map((company) => (
          <article
            className={`experience-overview-card${company.id === "adamat" ? " is-featured" : ""}`}
            key={company.id}
            style={{ "--company-accent": company.primaryColor } as CSSProperties}
          >
            <div className="experience-overview-card-topline">
              <span>{company.from} — {company.to}</span>
              <span>{company.location}</span>
            </div>
            <h3>{company.company}</h3>
            {company.id === "adamat" && <p className="experience-overview-highlight">{t.overview.managementTag}</p>}
            {company.client && <p className="experience-overview-client">{company.client}</p>}
            <p className="experience-overview-role">{company.role}</p>
            <p className="experience-overview-summary">{company.summary}</p>
            <div className="experience-overview-tags">
              {company.projects[0].technologies.slice(0, 5).map((technology) => (
                <span key={technology}>{technology}</span>
              ))}
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
