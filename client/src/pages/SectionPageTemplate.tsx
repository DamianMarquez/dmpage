import React from 'react';
import { Link } from 'react-router-dom';
import LanguageSwitch from '../components/LanguageSwitch';
import SectionHeader from '../components/SectionHeader';
import { useI18n } from '../i18n';
import '../components/Navbar.css';

type Props = {
  index: string;
  tag: string;
  title: string;
  children: React.ReactNode;
};

export default function SectionPageTemplate({ index, tag, title, children }: Props) {
  const { t, to } = useI18n();

  return (
    <main>
      <div className="page-lang-switch"><LanguageSwitch /></div>
      <section className="subpage">
        <Link to={to('/')} className="btn btn-ghost subpage-back">← {t.common.backHome}</Link>
        <SectionHeader index={index} title={tag} />
        <h1>{title}</h1>
        <div className="subpage-body">{children}</div>
      </section>
    </main>
  );
}
