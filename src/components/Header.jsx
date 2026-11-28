import { useEffect, useState } from 'react';
import { navigationItems } from '../data/siteContent.js';

export default function Header() {
  const [active, setActive] = useState('home');
  useEffect(() => {
    function updateActive() {
      let current = 'home';
      for (const item of navigationItems) {
        const target = document.getElementById(item.href.slice(1));
        if (target && target.getBoundingClientRect().top <= 100) current = target.id;
      }
      setActive(current);
    }
    updateActive();
    window.addEventListener('scroll', updateActive, { passive: true });
    window.addEventListener('resize', updateActive);
    return () => {
      window.removeEventListener('scroll', updateActive);
      window.removeEventListener('resize', updateActive);
    };
  }, []);
  return (
    <header className="site-header" id="page-top" tabIndex={-1}>
      <div className="academy-wrap academy-mast">
        <a className="brand" href="#home" aria-label="AI Integrator Bangla Lab হোম">
          <img className="lab-crest" src={import.meta.env.BASE_URL + 'assets/ai-integrator-crest.webp'} alt="AI Integrator Bangla Lab emblem" width="64" height="64" />
          <span><strong lang="en-GB">AI Integrator Bangla Lab</strong><small>এআই ইন্টিগ্রেটর বাংলা ল্যাব</small></span>
        </a>
        <a href="https://enamulhaque.co.uk/academy/" aria-label="Enamul Haque Academy">
          <img className="academy-master-logo" src="https://enamulhaque.co.uk/wp-content/uploads/2026/11/enamul-haque-academy-official-logo-768x256.png" alt="Enamul Haque Academy" width="230" height="77" />
        </a>
      </div>
      <nav className="site-nav" aria-label="প্রধান নেভিগেশন">
        <div className="academy-wrap academy-nav-inner">
          {navigationItems.map(item => <a key={item.href} href={item.href} aria-current={active === item.href.slice(1) ? 'location' : undefined}>{item.label}</a>)}
          <a className="academy-return" href="https://enamulhaque.co.uk/academy/">একাডেমিতে ফিরে যান ↗</a>
        </div>
      </nav>
    </header>
  );
}
