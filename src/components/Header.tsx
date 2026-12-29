import { useTranslation } from 'react-i18next';
import { MdWbSunny, MdNightlight } from 'react-icons/md';
import { useEffect, useState } from 'react';

type Props = { isDark: boolean; setIsDark: (value: boolean) => void };

const links = [
  ['home', 'home'],
  ['journey', 'journey_nav'],
  ['canada', 'canada_nav'],
  ['skills', 'skills_nav'],
  ['projects', 'projects'],
  ['contact', 'contact'],
];

function Header({ isDark, setIsDark }: Props) {
  const { t, i18n } = useTranslation();
  const [menuOpen, setMenuOpen] = useState(false);
  const [active, setActive] = useState('home');

  useEffect(() => {
    let pending = false;
    function update() {
      const sections = links.map(([id]) => document.getElementById(id)).filter(Boolean);
      const last = sections.filter(section => section!.getBoundingClientRect().top <= 145).pop();
      const atBottom = window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 4;
      setActive(atBottom ? 'contact' : last?.id || 'home');
      pending = false;
    }
    function onScroll() {
      if (!pending) {
        pending = true;
        requestAnimationFrame(update);
      }
    }
    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  function handleLanguage() {
    void i18n.changeLanguage(i18n.language.startsWith('zh') ? 'en' : 'zh');
    setMenuOpen(false);
  }

  return (
    <header className="site-header">
      <div className="site-shell header-inner">
        <a className="brand" href="#home" onClick={() => setMenuOpen(false)} aria-label="Julia Chu — Home">
          <span className="brand-mark" aria-hidden="true">JC.</span>
          <span className="brand-name">Julia Chu</span>
        </a>
        <nav id="portfolio-nav" aria-label={t('navigation_label')} className={'site-nav' + (menuOpen ? ' is-open' : '')}>
          {links.map(([id, key]) => (
            <a key={id} href={'#' + id} aria-current={active === id ? 'location' : undefined}
              onClick={() => { setMenuOpen(false); setActive(id); }}>
              {t(key)}
            </a>
          ))}
        </nav>
        <div className="header-controls">
          <button type="button" className="language-control" onClick={handleLanguage} aria-label={t('switch_lang')}>{t('switch_lang')}</button>
          <button type="button" className="icon-control" onClick={() => setIsDark(!isDark)} aria-label={t(isDark ? 'light_mode' : 'dark_mode')}>
            {isDark ? <MdWbSunny size={20} /> : <MdNightlight size={20} />}
          </button>
          <button type="button" className="menu-control icon-control" aria-controls="portfolio-nav" aria-expanded={menuOpen}
            aria-label={t(menuOpen ? 'close_menu' : 'open_menu')} onClick={() => setMenuOpen(!menuOpen)}>
            {menuOpen ? '×' : '☰'}
          </button>
        </div>
      </div>
    </header>
  );
}

export default Header;
