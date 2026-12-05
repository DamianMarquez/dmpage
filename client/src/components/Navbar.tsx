import type { User } from '@supabase/supabase-js';
import { supabase } from '../supabaseClient';
import './Navbar.css'
import LanguageSwitch from './LanguageSwitch';
import { useI18n } from '../i18n';

interface NavbarProps {
  user: User | null;
  onOpenLogin: () => void;
  showAuthControls?: boolean;
}

import { useEffect, useRef, useState } from 'react';

export default function Navbar({ user, onOpenLogin, showAuthControls = true }: NavbarProps) {
  const [menuOpen, setMenuOpen] = useState(false);
  const { t, to, pathname } = useI18n();
  const home = to('/');
  const homePath = pathname === home ? '' : home;
  const blogPath = to('/blog');
  const handleLogout = async () => {
    try {
      const { error } = await supabase.auth.signOut();
      if (error) {
        console.error('Error al cerrar sesión:', error.message);
      }
    } catch (err) {
      console.error('Error de red al cerrar sesión:', err);
    }
  };

  const toggleMenu = () => {
    setMenuOpen((v) => !v);
  };

  const progressRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const update = () => {
      const total = document.documentElement.scrollHeight - window.innerHeight;
      const ratio = total > 0 ? window.scrollY / total : 0;
      if (progressRef.current) progressRef.current.style.transform = `scaleX(${ratio})`;
    };
    update();
    window.addEventListener('scroll', update, { passive: true });
    return () => window.removeEventListener('scroll', update);
  }, []);

  useEffect(() => {
  const handleResize = () => {
    if (window.innerWidth > 1024) {
      setMenuOpen(false);
    }
  };

  window.addEventListener('resize', handleResize);

  return () => {
    window.removeEventListener('resize', handleResize);
  };
}, []);

  return (
    <nav>
      <a href={`${homePath}#hero`} className="nav-logo">
        DM<span>.</span>
      </a>
      {/* Desktop links */}
      <ul className="nav-links" aria-label={t.nav.main}>
        <li><a href={`${homePath}#about`}>{t.nav.about}</a></li>
        <li><a href={`${homePath}#projects`}>{t.nav.projects}</a></li>
        <li><a href={`${homePath}#experience`}>{t.nav.experience}</a></li>
        <li><a href={`${homePath}#skills`}>{t.nav.skills}</a></li>
        <li><a href={`${homePath}#contact`}>{t.nav.contact}</a></li>
        <li><a href={blogPath}>{t.nav.blog}</a></li>
        <li><a href="/games">{t.nav.games}</a></li>
        <li><LanguageSwitch /></li>
        {showAuthControls && (user ? (
          <li className="nav-user-item">
            <span className="user-email" title={user.email}>
              {user.email?.split('@')[0]}
            </span>
            <button onClick={handleLogout} className="btn-nav-logout">
              {t.nav.logout}
            </button>
          </li>
        ) : (
          <li>
            <button onClick={onOpenLogin} className="btn-nav-login">
              {t.nav.login}
            </button>
          </li>
        ))}
      </ul>
      {/* Mobile menu toggle */}
      <button aria-label={t.nav.openMenu} className="btn-nav-login menu-toggle" onClick={toggleMenu}>
        {t.nav.menu}
      </button>
      {menuOpen && (
        <ul className="mobile-menu" aria-label={t.nav.mobile}>
          <li><a href={`${homePath}#about`} onClick={() => setMenuOpen(false)}>{t.nav.about}</a></li>
          <li><a href={`${homePath}#projects`} onClick={() => setMenuOpen(false)}>{t.nav.projects}</a></li>
          <li><a href={`${homePath}#experience`} onClick={() => setMenuOpen(false)}>{t.nav.experience}</a></li>
          <li><a href={`${homePath}#skills`} onClick={() => setMenuOpen(false)}>{t.nav.skills}</a></li>
          <li><a href={`${homePath}#contact`} onClick={() => setMenuOpen(false)}>{t.nav.contact}</a></li>
          <li><a href={blogPath} onClick={() => setMenuOpen(false)}>{t.nav.blog}</a></li>
          <li><a href="/games" onClick={() => setMenuOpen(false)}>{t.nav.games}</a></li>
          <li><LanguageSwitch /></li>
          {showAuthControls && (user ? (
            <li className="nav-user-item" style={{ marginTop: '0.5rem' }}>
              <span className="user-email" title={user.email}>
                {user.email?.split('@')[0]}
              </span>
              <button onClick={() => { handleLogout(); setMenuOpen(false); }} className="btn-nav-logout">{t.nav.logout}</button>
            </li>
          ) : (
            <li>
              <button onClick={() => { onOpenLogin(); setMenuOpen(false); }} className="btn-nav-login" style={{ marginTop: '0.5rem' }}>{t.nav.login}</button>
            </li>
          ))}
        </ul>
      )}
      <span ref={progressRef} className="scroll-progress" aria-hidden="true" />
    </nav>
  );
}
