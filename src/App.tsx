import { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import Header from './components/Header';
import Home from './pages/Home';
import About from './pages/About';
import Skills from './pages/Skills';
import Projects from './pages/Projects';
import Contact from './pages/Contact';
import { MotionConfig } from 'framer-motion';

const legacyRoutes: Record<string, string> = {
  '/about': '#journey',
  '/projects': '#projects',
  '/all-projects': '#projects',
  '/contact': '#contact',
};

function App() {
  const { i18n, t } = useTranslation();
  const [isDark, setIsDark] = useState(() => localStorage.getItem('theme') === 'dark');

  useEffect(() => {
    localStorage.setItem('theme', isDark ? 'dark' : 'light');
    document.documentElement.style.colorScheme = isDark ? 'dark' : 'light';
    document.querySelector('meta[name="theme-color"]')?.setAttribute('content', isDark ? '#172724' : '#f8f4ea');
  }, [isDark]);

  useEffect(() => {
    const zh = i18n.language.startsWith('zh');
    document.documentElement.lang = zh ? 'zh-Hant' : 'en';
    document.title = t('site_title');
  }, [i18n.language, t]);

  useEffect(() => {
    const path = window.location.pathname.replace(/\/$/, '') || '/';
    const target = legacyRoutes[path] || window.location.hash;
    if (legacyRoutes[path]) window.history.replaceState(null, '', '/' + target);
    if (target) {
      const frame = requestAnimationFrame(() => document.getElementById(target.slice(1))?.scrollIntoView({ behavior: 'instant' }));
      return () => cancelAnimationFrame(frame);
    }
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <div className="portfolio" data-theme={isDark ? 'dark' : 'light'}>
        <a href="#home" className="skip-link">{t('skip_to_content')}</a>
        <Header isDark={isDark} setIsDark={setIsDark} />
        <main id="main-content" className="site-shell">
          <Home />
          <About />
          <Skills />
          <Projects isDark={isDark} />
          <Contact isDark={isDark} />
        </main>
        <footer className="site-shell site-footer">
          <span>© {new Date().getFullYear()} Julia Chu</span>
          <a href="#home">{t('back_to_top')} ↑</a>
        </footer>
      </div>
    </MotionConfig>
  );
}

export default App;
