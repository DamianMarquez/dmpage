import { useState, useEffect } from 'react';
import type { User } from '@supabase/supabase-js';
import { supabase } from '../supabaseClient';

import Navbar from '../components/Navbar';
import Hero from '../components/Hero';
import AboutSection from '../components/AboutSection';
import ExperienceOverview from '../components/ExperienceOverview';
import SkillsSection from '../components/SkillsSection';
import ContactSection from '../components/ContactSection';
import ZeroToOneSection from '../components/ZeroToOneSection';
import ProjectsSection from '../components/ProjectsSection';
import Footer from '../components/Footer';
import LoginModal from '../components/LoginModal';
import SeoHead from '../seo/SeoHead';

import { useIntersectionAnimation } from '../hooks/useIntersectionAnimation';
import { useSpotlight } from '../hooks/useSpotlight';

export default function HomePage() {
  useIntersectionAnimation(
    'main section:not(#hero) .section-header, main section:not(#hero) > h2, .about-text p, .detail-item, .project-case, .experience-overview-stat, .experience-overview-card, .skill-card, .contact-card'
  );
  useSpotlight('.project-case, .skill-card, .experience-overview-card');

  const [user, setUser] = useState<User | null>(null);
  const [isLoginOpen, setIsLoginOpen] = useState(false);

  // Escuchar el estado de autenticación de Supabase
  useEffect(() => {
    // 1. Obtener sesión activa al cargar
    supabase.auth.getSession().then(({ data: { session } }) => {
      setUser(session?.user ?? null);
    });

    // 2. Escuchar cambios de autenticación
    const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => {
      setUser(session?.user ?? null);
    });

    return () => {
      subscription.unsubscribe();
    };
  }, []);

  return (
    <>
      <SeoHead page="home" />
      <Navbar user={user} onOpenLogin={() => setIsLoginOpen(true)} />

      <main>
        <Hero />
        <AboutSection />
        <ZeroToOneSection />
        <ProjectsSection />
        <ExperienceOverview />
        <SkillsSection />
        <ContactSection />
      </main>

      <Footer />

      <LoginModal isOpen={isLoginOpen} onClose={() => setIsLoginOpen(false)} />
    </>
  );
}
