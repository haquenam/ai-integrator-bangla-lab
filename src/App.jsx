import { useEffect, useState } from 'react';
import Header from './components/Header.jsx';
import Footer from './components/Footer.jsx';
import Roadmap from './components/Roadmap.jsx';
import ReadinessDashboard from './components/ReadinessDashboard.jsx';
import PracticeBriefBuilder from './components/PracticeBriefBuilder.jsx';
import AgentPracticeStudio from './components/AgentPracticeStudio.jsx';
import PortfolioBuilder from './components/PortfolioBuilder.jsx';
import ClientBriefBuilder from './components/ClientBriefBuilder.jsx';
import ResourcesLibrary from './components/ResourcesLibrary.jsx';
import {
  credibilityStats,
  featureCards,
  journeySteps,
  placeholderSections,
} from './data/siteContent.js';

function scrollToSection(hash, behavior = 'smooth') {
  if (!hash || hash === '#') {
    return;
  }

  const targetId = decodeURIComponent(hash.slice(1));
  const target = document.getElementById(targetId);

  if (!target) {
    return;
  }

  const header = document.querySelector('.site-header');
  const headerPosition = header ? window.getComputedStyle(header).position : '';
  const headerOffset =
    header && (headerPosition === 'sticky' || headerPosition === 'fixed')
      ? header.getBoundingClientRect().height
      : 0;
  const top = targetId === 'home' ? 0 : target.getBoundingClientRect().top + window.scrollY - headerOffset - 16;

  window.scrollTo({
    top: Math.max(0, top),
    behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : behavior,
  });
}

function useSectionNavigation() {
  useEffect(() => {
    function handleSectionClick(event) {
      if (!(event.target instanceof Element)) {
        return;
      }

      const anchor = event.target.closest('a[href^="#"]');
      const hash = anchor?.getAttribute('href');

      if (!hash || hash === '#') {
        return;
      }

      const targetId = decodeURIComponent(hash.slice(1));
      if (!document.getElementById(targetId)) {
        return;
      }

      event.preventDefault();
      window.history.pushState(null, '', hash);
      scrollToSection(hash);
    }

    function handleHistoryNavigation() {
      scrollToSection(window.location.hash, 'auto');
    }

    document.addEventListener('click', handleSectionClick);
    window.addEventListener('popstate', handleHistoryNavigation);

    if (window.location.hash) {
      window.requestAnimationFrame(() => scrollToSection(window.location.hash, 'auto'));
    }

    return () => {
      document.removeEventListener('click', handleSectionClick);
      window.removeEventListener('popstate', handleHistoryNavigation);
    };
  }, []);
}

function Hero() {
  return (
    <section className="hero" id="home">
      <div className="hero-content">
        <p className="eyebrow" lang="en-GB">AN ENAMUL HAQUE ACADEMY INITIATIVE</p>
        <h1 lang="en-GB">AI Integrator Bangla Lab</h1>
        <p className="hero-subtitle">ভবিষ্যৎ এআই ইন্টিগ্রেটরদের জন্য বাংলা অনুশীলন ল্যাব</p>
        <p className="hero-positioning">
          ব্যবসা প্রতিষ্ঠানগুলো নতুন এআই মডেল বানাতে চায় না। তারা তাদের বিদ্যমান ওয়েবসাইট,
          ফাইল, গ্রাহক বার্তা, নীতিমালা, পণ্য তালিকা এবং কাজের প্রক্রিয়ার সঙ্গে এআই যুক্ত
          করতে চায়। এই কাজটাই করে একজন এআই ইন্টিগ্রেটর।
        </p>
        <div className="hero-actions" aria-label="প্রধান কাজের লিংক">
          <a className="button button-primary" href="#roadmap">শেখা শুরু করুন →</a>
          <a className="button button-secondary" href="#practice">অনুশীলন ব্রিফ তৈরি করুন</a>
          <a className="button button-ghost" href="#portfolio">পোর্টফোলিও প্রস্তুত করুন</a>
        </div>
      </div>
      <aside className="hero-panel academy-journey" aria-label="শেখার ল্যাবের মূল দিক">
        <h2>কীভাবে শিখবেন?</h2>
        <p>ভিডিও দেখা থেকে তৈরি করা পর্যন্ত</p>
        <ol>{journeySteps.map((step, i) => <li key={step}><span aria-hidden="true">{String(i + 1).padStart(2, '0')}</span>{step}</li>)}</ol>
        <p className="journey-note">বিনামূল্যে শিখুন, নিজের হাতে তৈরি করুন।</p>
      </aside>
    </section>
  );
}

function CredibilityStrip() {
  return (
    <section className="credibility-strip" aria-label="শেখার কেন্দ্রের পরিসংখ্যান">
      {credibilityStats.map((stat) => (
        <div key={stat} className="stat-card">
          {stat}
        </div>
      ))}
    </section>
  );
}

function FeatureSection() {
  return (
    <section className="section" aria-labelledby="features-title">
      <div className="section-heading">
        <p className="eyebrow">ল্যাবের মূল অংশ</p>
        <h2 id="features-title">শেখা, অনুশীলন ও পোর্টফোলিওর জন্য এক জায়গা</h2>
      </div>
      <div className="feature-grid">
        {featureCards.map((feature) => (
          <article className="feature-card" key={feature.title}>
            <div className="feature-icon" aria-hidden="true">
              ✦
            </div>
            <h3>{feature.title}</h3>
            <p>{feature.description}</p>
          </article>
        ))}
      </div>
    </section>
  );
}

function PlaceholderSections() {
  return (
    <div className="placeholder-wrapper">
      {placeholderSections.map((section) => {
        if (section.id === 'readiness') {
          return <ReadinessDashboard key={section.id} />;
        }

        if (section.id === 'practice') {
          return <PracticeBriefBuilder key={section.id} />;
        }

        if (section.id === 'prompt-builder') {
          return <AgentPracticeStudio key={section.id} />;
        }

        if (section.id === 'portfolio') {
          return <PortfolioBuilder key={section.id} />;
        }

        if (section.id === 'client-brief') {
          return <ClientBriefBuilder key={section.id} />;
        }

        if (section.id === 'resources') {
          return <ResourcesLibrary key={section.id} />;
        }

        return (
          <section className="placeholder-section" id={section.id} key={section.id}>
            <p className="eyebrow">{section.eyebrow}</p>
            <h2>{section.title}</h2>
            <p>{section.description}</p>
            <span className="coming-soon">পরবর্তী সংস্করণে বিস্তারিত আসছে</span>
          </section>
        );
      })}
    </div>
  );
}

function BackToTop() {
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const update = () => setVisible(window.scrollY >= 180);
    update();
    window.addEventListener('scroll', update, { passive: true });
    return () => window.removeEventListener('scroll', update);
  }, []);
  function goToTop() {
    window.history.replaceState(null, '', window.location.pathname + window.location.search + '#home');
    window.scrollTo({ top: 0, behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth' });
    document.getElementById('page-top')?.focus({ preventScroll: true });
  }
  return <button type="button" className="academy-top-button" hidden={!visible} onClick={goToTop}><span aria-hidden="true">↑</span> উপরে ফিরে যান</button>;
}

export default function App() {
  useSectionNavigation();

  return (
    <>
      <a className="academy-skip" href="#main-content">মূল কনটেন্টে যান</a>
      <Header />
      <main id="main-content" tabIndex={-1}>
        <Hero />
        <CredibilityStrip />
        <FeatureSection />
        <Roadmap />
        <PlaceholderSections />
      </main>
      <Footer />
      <BackToTop />
    </>
  );
}
